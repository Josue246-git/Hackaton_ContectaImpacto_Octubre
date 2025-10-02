import { GoogleGenAI } from '@google/genai';
import type { ConfiguracionExtraccion } from "../extraction/extraccion";
import { mkdir, writeFile, readdir, unlink } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export interface PDFProcessingResult {
  success: boolean;
  fileName: string;
  extractedData: Record<string, any> | null;
  rawText?: string;
  error?: string;
  templateUsed?: {
    source: string;
    templateId?: string;
    templateName?: string;
  } | null;
}

/**
 * Convierte un PDF a imágenes PNG usando pdftoppm (poppler-utils)
 */
async function convertPDFToImages(pdfBuffer: Buffer): Promise<string[]> {
  // Crear directorio temporal único
  const tempDir = join(tmpdir(), `pdf-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  await mkdir(tempDir, { recursive: true });

  const pdfPath = join(tempDir, 'input.pdf');
  const outputPrefix = join(tempDir, 'page');

  try {
    // Guardar el PDF temporalmente
    await writeFile(pdfPath, pdfBuffer);

    // Convertir PDF a imágenes PNG usando pdftoppm (de poppler-utils)
    // -png: formato PNG
    // -r 150: resolución 150 DPI (buena calidad para OCR)
    await Bun.$`pdftoppm -png -r 150 ${pdfPath} ${outputPrefix}`.quiet();

    // Leer todas las imágenes generadas
    const files = await readdir(tempDir);
    const imageFiles = files
      .filter(f => f.endsWith('.png'))
      .sort(); // Ordenar por nombre para mantener el orden de páginas

    const images: string[] = [];
    for (const imageFile of imageFiles) {
      const imagePath = join(tempDir, imageFile);
      const imageBuffer = await Bun.file(imagePath).arrayBuffer();
      const base64Image = Buffer.from(imageBuffer).toString('base64');
      images.push(base64Image);
    }

    return images;
  } finally {
    // Limpiar archivos temporales
    try {
      const files = await readdir(tempDir);
      await Promise.all(files.map(f => unlink(join(tempDir, f))));
      await unlink(tempDir);
    } catch (cleanupError) {
      console.warn(`⚠️  No se pudo limpiar directorio temporal: ${tempDir}`);
    }
  }
}

/**
 * Procesa un archivo PDF usando OpenAI Vision API
 * Convierte cada página del PDF a imagen y las procesa
 * Soporta PDFs con texto e imágenes (fotos de reportes, indicadores, etc.)
 */
export async function processPDFWithVision(
  file: File,
  configuracion: ConfiguracionExtraccion,
  templateInfo?: { source: string; templateId?: string; templateName?: string } | null
): Promise<PDFProcessingResult> {
  try {
    console.log(`📄 Procesando PDF: ${file.name} (${file.size} bytes)`);

    // Convertir el archivo File a Buffer
    const arrayBuffer = await file.arrayBuffer();
    const pdfBuffer = Buffer.from(arrayBuffer);

    console.log(`🔄 Convirtiendo páginas del PDF a imágenes...`);

    // Convertir PDF a imágenes usando pdftoppm
    const images = await convertPDFToImages(pdfBuffer);

    console.log(`📊 Total de páginas convertidas: ${images.length}`);

    // Construir las instrucciones de campos de forma detallada
    const instruccionesCampos = Object.entries(configuracion)
      .map(([campo, config]) => {
        let instruccion = `- ${campo} (tipo: ${config.tipo}): ${config.descripcion}`;
        if (config.ejemplo) {
          instruccion += `\n  Ejemplo: ${config.ejemplo}`;
        }
        return instruccion;
      })
      .join("\n");

    const prompt = `
Analiza este documento PDF (${images.length} página${images.length > 1 ? 's' : ''}) que puede contener texto, tablas, gráficos e imágenes (como fotos de reportes o indicadores).

IMPORTANTE: Este PDF se te presenta como ${images.length} imagen${images.length > 1 ? 'es' : ''} (una por página). Analiza TODAS las imágenes para extraer la información completa.

INSTRUCCIONES CRÍTICAS:
1. Responde ÚNICAMENTE con un objeto JSON válido
2. NO incluyas bloques de código markdown (\`\`\`json), explicaciones ni texto adicional
3. EXTRAE SOLAMENTE LOS CAMPOS ESPECIFICADOS A CONTINUACIÓN - NO agregues campos adicionales
4. Lee TODO el contenido de TODAS las páginas: texto, tablas, imágenes con texto (OCR), gráficos
5. Si encuentras tablas distribuidas en varias páginas, combínalas en un solo array
6. Si un campo no existe en ninguna página, usa null
7. Respeta los tipos de datos especificados para cada campo
8. Si las imágenes no son legibles o de baja calidad, indica null en los campos afectados

CAMPOS A EXTRAER (SOLO ESTOS CAMPOS):
${instruccionesCampos}

REGLAS ESTRICTAS:
- El objeto JSON de respuesta debe contener ÚNICAMENTE los campos listados arriba
- NO agregues campos adicionales como "indicadoresClave", "usoDeFondos", "_imageQualityWarning", etc.
- Si hay información adicional en el PDF que no coincide con los campos solicitados, ignórala
- Cada campo debe tener exactamente el nombre especificado (respeta mayúsculas/minúsculas)

MANEJO DE TABLAS:
- Si una tabla tiene múltiples filas (incluso en diferentes páginas), extrae como array de objetos
- Cada fila de la tabla debe ser un objeto con las columnas como propiedades
- Normaliza los nombres de las columnas (sin espacios, en camelCase)

MANEJO DE IMÁGENES:
- Si las páginas contienen fotos de reportes, aplica OCR para extraer el texto
- Si las imágenes son de gráficos o indicadores, describe los valores numéricos visibles
- Si una imagen no es legible, indica null en los campos correspondientes

VALIDACIÓN DE CONTENIDO:
Si el PDF no contiene la información solicitada o no es el tipo de contenido apropiado, responde ÚNICAMENTE:
{"error": "El PDF no contiene la información solicitada"}

Recuerda: SOLO JSON con los campos especificados, sin texto adicional, sin campos extra.
`;

    console.log(`🤖 Enviando ${images.length} imagen${images.length > 1 ? 'es' : ''} a Gemini Vision API...`);

    // Construir el contenido con las imágenes en formato Gemini
    const contents: any[] = [];

    // Agregar el prompt del sistema y del usuario
    const systemPrompt = `Eres un experto en extracción de datos de documentos PDF.
Tus capacidades:
- Leer y analizar múltiples páginas de documentos
- Aplicar OCR a imágenes con texto
- Extraer información de gráficos e indicadores visuales
- Combinar información de múltiples páginas
- Normalizar datos a JSON estructurado
- Identificar cuando las imágenes tienen baja calidad

REGLA CRÍTICA: Respondes ÚNICAMENTE con JSON válido. Sin explicaciones, sin bloques de código, sin texto adicional.

${prompt}`;

    contents.push(systemPrompt);

    // Agregar todas las imágenes
    images.forEach((base64Image, index) => {
      contents.push({
        inlineData: {
          data: base64Image,
          mimeType: 'image/png',
        },
      });
      console.log(`  📸 Agregada imagen de página ${index + 1}`);
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents,
      config: {
        temperature: 0.1,
      },
    });

    const contenido = response.text;

    if (!contenido) {
      throw new Error("No se recibió respuesta del modelo");
    }

    console.log(`✅ Respuesta recibida de OpenAI`);

    // Limpiar la respuesta de forma agresiva
    let jsonLimpio = contenido.trim();

    // Remover bloques de código markdown
    jsonLimpio = jsonLimpio.replace(/```json\n?/g, "");
    jsonLimpio = jsonLimpio.replace(/```\n?/g, "");

    // Remover posibles textos antes/después del JSON
    const jsonMatch = jsonLimpio.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonLimpio = jsonMatch[0];
    }

    // Parsear el JSON
    const datos = JSON.parse(jsonLimpio);

    // Verificar si hubo un error de contenido
    if (datos.error) {
      return {
        success: false,
        fileName: file.name,
        extractedData: null,
        error: datos.error,
        templateUsed: templateInfo,
      };
    }

    console.log(`📊 Datos extraídos exitosamente`);

    return {
      success: true,
      fileName: file.name,
      extractedData: datos,
      templateUsed: templateInfo,
    };
  } catch (error) {
    console.error("❌ Error al procesar PDF:", error);

    return {
      success: false,
      fileName: file.name,
      extractedData: null,
      error: error instanceof Error ? error.message : "Error desconocido al procesar PDF",
      templateUsed: templateInfo,
    };
  }
}
