import OpenAI from "openai";
import { config } from "dotenv";

// Cargar variables de entorno
config();

// Configuración del cliente z.ai usando la librería de OpenAI
const client = new OpenAI({
    apiKey: process.env.ZAI_API_KEY, // Tu API key de z.ai
    baseURL: "https://api.z.ai/api/paas/v4", // URL base de z.ai
});

export interface ValorAExtraer {
    [campo: string]: string | number | null;
}

export async function procesarTexto(texto: string, valores: ValorAExtraer): Promise<Record<string, string | number> | { error: string }> {
    const campos = Object.keys(valores);
    try {
        // Crear el prompt con las instrucciones y descripciones
        const prompt = `
Analiza el siguiente texto y extrae la información solicitada.

IMPORTANTE: Responde ÚNICAMENTE con un objeto JSON válido. No incluyas texto adicional, explicaciones ni bloques de código markdown.

Extrae los siguientes campos:
${campos.map(campo => `- ${campo}: ${valores[campo]}`).join('\n')}

Si el texto NO contiene información de una persona o no es el tipo de contenido apropiado, responde con:
{"error": "El texto proporcionado no contiene información de persona o no es el tipo de archivo correcto"}

Texto a analizar:
${texto}
`;

        const response = await client.chat.completions.create({
            model: "GLM-4.5-Flash", // O el modelo que uses en z.ai
            messages: [
                {
                    role: "system",
                    content: "Eres un asistente que extrae información estructurada de textos. Siempre respondes con JSON válido únicamente, sin texto adicional.",
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.1, // Baja temperatura para respuestas más consistentes
        });

        const contenido = response.choices[0]?.message?.content;

        if (!contenido) {
            throw new Error("No se recibió respuesta del modelo");
        }

        // Limpiar la respuesta por si incluye bloques de código markdown
        const jsonLimpio = contenido
            .replace(/```json\n?/g, "")
            .replace(/```\n?/g, "")
            .trim();

        // Parsear el JSON
        const datos = JSON.parse(jsonLimpio);

        return datos;
    } catch (error) {
        console.error("Error al procesar el texto:", error);
        throw error;
    }
}

// Ejemplo de uso
const textoEjemplo = `
Hola, mi nombre es Juan Pérez y tengo 32 años. 
Puedes contactarme en juan.perez@email.com o al teléfono +34 666 555 444.
Vivo en Calle Mayor 123, 28013 Madrid, España.
`;

async function main() {
    const valores = {
        "nombre": "nombre completo de la persona",
        "edad": "edad en años",
        "email": "correo electrónico",
        "telefono": "número de teléfono con código de país",
        "direccion": "dirección completa incluyendo calle, ciudad, código postal y país",
        "profesion": "profesión u ocupación actual",
    }

    const resultado = await procesarTexto(textoEjemplo, valores);

    if ("error" in resultado) {
        console.log("❌", resultado.error);
    } else {
        console.log("✅ Datos extraídos:", resultado);
        console.log(JSON.stringify(resultado, null, 2));
    }

    // Ejemplo con texto no válido
    const textoInvalido = "Este es un texto sobre la historia del arte renacentista.";
    const resultadoInvalido = await procesarTexto(textoInvalido, valores);
    console.log("\n--- Prueba con texto no válido ---");
    console.log(resultadoInvalido);
}

// main()