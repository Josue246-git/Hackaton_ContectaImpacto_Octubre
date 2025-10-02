import OpenAI from "openai";
import { config } from "dotenv";

// Cargar variables de entorno
config();

// Configuración del cliente z.ai usando la librería de OpenAI
const client = new OpenAI({
    apiKey: process.env.ZAI_API_KEY, // Tu API key de z.ai
    baseURL: "https://api.z.ai/api/paas/v4", // URL base de z.ai
});
export type TipoDato = "string" | "number" | "array" | "object" | "boolean";

export interface ConfiguracionCampo {
    descripcion: string;
    tipo: TipoDato;
    ejemplo?: string; // Ejemplo de cómo debería verse el dato
}

export interface ConfiguracionExtraccion {
    [campo: string]: ConfiguracionCampo;
}

export async function procesarTexto(
    texto: string,
    configuracion: ConfiguracionExtraccion
): Promise<Record<string, any> | { error: string }> {
    try {
        // Construir las instrucciones de campos de forma más detallada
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
Analiza el siguiente texto y extrae la información solicitada. El texto puede contener tablas en formato markdown, listas, o valores sueltos.

INSTRUCCIONES CRÍTICAS:
1. Responde ÚNICAMENTE con un objeto JSON válido
2. NO incluyas bloques de código markdown (\`\`\`json), explicaciones ni texto adicional
3. Si encuentras tablas, extrae su contenido como arrays de objetos
4. Si un campo no existe en el texto, usa null
5. Respeta los tipos de datos especificados para cada campo

CAMPOS A EXTRAER:
${instruccionesCampos}

MANEJO DE TABLAS:
- Si una tabla tiene múltiples filas, extrae como array de objetos
- Cada fila de la tabla debe ser un objeto con las columnas como propiedades
- Normaliza los nombres de las columnas (sin espacios, en camelCase)

VALIDACIÓN:
Si el texto no contiene la información solicitada o no es el tipo de contenido apropiado, responde ÚNICAMENTE:
{"error": "El texto no contiene la información solicitada"}

TEXTO A ANALIZAR:
${texto}

Recuerda: SOLO JSON, sin texto adicional.
`;

        const response = await client.chat.completions.create({
            model: "GLM-4.5-Flash",
            messages: [
                {
                    role: "system",
                    content: `Eres un experto en extracción de datos estructurados. 
Tus capacidades:
- Extraer información de tablas markdown
- Normalizar datos a JSON
- Identificar y estructurar información compleja
- Convertir tablas a arrays de objetos

REGLA CRÍTICA: Respondes ÚNICAMENTE con JSON válido. Sin explicaciones, sin bloques de código, sin texto adicional.`,
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.1,
        });

        const contenido = response.choices[0]?.message?.content;

        if (!contenido) {
            throw new Error("No se recibió respuesta del modelo");
        }

        // Limpiar la respuesta de forma más agresiva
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

        return datos;
    } catch (error) {
        console.error("Error al procesar el texto:", error);
        throw error;
    }
}

// === EJEMPLO 1: Datos con tablas (tu caso) ===
const textoConTablas = `## Resumen Ejecutivo

| Sección | Descripción |
| --- | --- |
| Resumen Ejecutivo | Proyecto 'Nutrición Infantil Comunitaria': En septiembre 2025 se atendieron 350 niños/as con alimentación balanceada, talleres de nutrición y controles médicos. |

## Indicadores Clave

| Indicador | Meta Mensual | Resultado | Cumplimiento |
| --- | --- | --- | --- |
| Niños atendidos | 300 | 350 | 117% |
| Talleres realizados | 10 | 12 | 120% |
| Controles médicos | 150 | 140 | 93% |
| Kits alimenticios entregados | 250 | 260 | 104% |

## Uso de Fondos

| Categoría | Monto Asignado (USD) | Monto Ejecutado (USD) | Observaciones |
| --- | --- | --- | --- |
| Alimentación | 5000 | 4800 | Ejecución dentro de lo previsto |
| Salud | 2000 | 1900 | Menor número de consultas médicas |
| Capacitación | 1500 | 1600 | Se realizaron talleres adicionales |`;

async function ejemploConTablas() {
    console.log("=== EJEMPLO 1: Extracción de tablas ===\n");

    const configuracion: ConfiguracionExtraccion = {
        nombreProyecto: {
            descripcion: "Nombre del proyecto mencionado en el resumen ejecutivo",
            tipo: "string",
        },
        mesReporte: {
            descripcion: "Mes del reporte",
            tipo: "string",
        },
        indicadores: {
            descripcion: "Array con todos los indicadores de la tabla 'Indicadores Clave'. Cada objeto debe tener: indicador, metaMensual, resultado, cumplimiento",
            tipo: "array",
            ejemplo: '[{"indicador": "Niños atendidos", "metaMensual": 300, "resultado": 350, "cumplimiento": "117%"}]',
        },
        usoFondos: {
            descripcion: "Array con el uso de fondos. Cada objeto debe tener: categoria, montoAsignado, montoEjecutado, observaciones",
            tipo: "array",
            ejemplo: '[{"categoria": "Alimentación", "montoAsignado": 5000, "montoEjecutado": 4800}]',
        },
        totalNinosAtendidos: {
            descripcion: "Número total de niños atendidos mencionado en el resumen",
            tipo: "number",
        },
        pelicula_favorita: {
            descripcion: "Película favorita (campo que no existe en el texto, para probar manejo de datos faltantes)",
            tipo: "string",
        }
    };

    const resultado = await procesarTexto(textoConTablas, configuracion);
    console.log(JSON.stringify(resultado, null, 2));
}

// === EJEMPLO 2: Datos mixtos (tablas + valores sueltos) ===
const textoMixto = `
# Informe del Proyecto

El proyecto "Educación Digital" atendió a 500 estudiantes durante el trimestre.
Responsable: María González
Presupuesto total: $15,000 USD

## Actividades Realizadas

| Actividad | Participantes | Fecha |
| --- | --- | --- |
| Taller de programación | 120 | 15/09/2025 |
| Curso de robótica | 80 | 20/09/2025 |

Nivel de satisfacción general: 95%
`;

async function ejemploMixto() {
    console.log("\n=== EJEMPLO 2: Datos mixtos ===\n");

    const configuracion: ConfiguracionExtraccion = {
        nombreProyecto: {
            descripcion: "Nombre del proyecto entre comillas",
            tipo: "string",
        },
        responsable: {
            descripcion: "Nombre del responsable del proyecto",
            tipo: "string",
        },
        presupuesto: {
            descripcion: "Presupuesto total en USD (solo el número)",
            tipo: "number",
        },
        totalEstudiantes: {
            descripcion: "Número total de estudiantes atendidos",
            tipo: "number",
        },
        actividades: {
            descripcion: "Array con las actividades de la tabla. Cada objeto: actividad, participantes, fecha",
            tipo: "array",
        },
        satisfaccion: {
            descripcion: "Porcentaje de satisfacción (solo el número, sin el símbolo %)",
            tipo: "number",
        },
        pelicula_favorita: {
            descripcion: "Película favorita (campo que no existe en el texto, para probar manejo de datos faltantes)",
            tipo: "string",
        }
    };

    const resultado = await procesarTexto(textoMixto, configuracion);
    console.log(JSON.stringify(resultado, null, 2));
}

// === EJEMPLO 3: Datos simples (sin tablas) ===
const textoPerfil = `
Hola, mi nombre es Juan Pérez y tengo 32 años.
Puedes contactarme en juan.perez@email.com o al teléfono +34 666 555 444.
Vivo en Calle Mayor 123, 28013 Madrid, España.
Trabajo como desarrollador de software.
`;

async function ejemploPerfil() {
    console.log("\n=== EJEMPLO 3: Perfil simple ===\n");

    const configuracion: ConfiguracionExtraccion = {
        nombre: {
            descripcion: "Nombre completo de la persona",
            tipo: "string",
        },
        edad: {
            descripcion: "Edad en años",
            tipo: "number",
        },
        email: {
            descripcion: "Correo electrónico",
            tipo: "string",
        },
        telefono: {
            descripcion: "Número de teléfono con código de país",
            tipo: "string",
        },
        direccion: {
            descripcion: "Dirección completa",
            tipo: "string",
        },
        profesion: {
            descripcion: "Profesión u ocupación actual",
            tipo: "string",
        },
        pelicula_favorita: {
            descripcion: "Película favorita (campo que no existe en el texto, para probar manejo de datos faltantes)",
            tipo: "string",
        }
    };

    const resultado = await procesarTexto(textoPerfil, configuracion);
    console.log(JSON.stringify(resultado, null, 2));
}

// Ejecutar todos los ejemplos
async function main() {
    try {
        await ejemploConTablas();
        await ejemploMixto();
        await ejemploPerfil();
    } catch (error) {
        console.error("Error en main:", error);
    }
}

// main()