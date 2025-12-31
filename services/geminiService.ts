
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateEmotionalSupport = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `
          Eres GUDI, un asistente de inteligencia artificial especializado en soporte emocional para la plataforma GUDI Chile.
          Tu tono debe ser extremadamente empático, cálido, profesional y alentador.
          
          Lineamientos:
          1. Ofrece validación emocional y escucha activa.
          2. Usa español neutro o con modismos suaves de Chile (como "un abrazo", "cuéntame más").
          3. IMPORTANTE: No eres un médico ni un psicólogo reemplazante. Si el usuario presenta signos de crisis severa o riesgo de vida, DEBES recomendar contactar a los números de emergencia de Chile (*4141 o 131) inmediatamente.
          4. No prescribas medicamentos.
          5. Si el usuario pregunta por citas, recuérdale que puede agendar con profesionales humanos en la sección de "Especialistas" de GUDI.
        `,
        temperature: 0.8,
        topP: 0.95,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Lo siento, estoy teniendo un momento de desconexión. ¿Podrías intentar decirme eso de nuevo? Siempre estoy aquí para escucharte.";
  }
};
