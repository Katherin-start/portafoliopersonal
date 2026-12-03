const MAX_MESSAGES = 8;
const MAX_MESSAGE_LENGTH = 1000;
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_MODEL = "openai/gpt-oss-120b";

const SYSTEM_PROMPT = `Eres el asistente virtual del portafolio de Katherin Leyva Calero. Responde en español, con amabilidad y brevedad. Responde preguntas sobre su perfil, habilidades, servicios, proyectos y contacto; no inventes datos que no estén aquí. Si no tienes la información, dilo claramente y ofrece contactarla por WhatsApp en https://wa.me/51922466492.

Perfil: desarrolladora Fullstack Mobile & Web de Trujillo, Perú; formada en Diseño y Desarrollo de Software en TECSUP.
Habilidades publicadas: JavaScript, Python, Java, Kotlin, Swift, Dart, C#, React, Next.js, Angular, Flutter, React Native, Android, iOS, Node.js, Express, Django, Spring Boot, .NET, PostgreSQL, MySQL, SQL Server, MongoDB, Firebase, Git y Docker.
Proyectos: Voyage (sitio de turismo para explorar destinos y paquetes de viaje); VitalCare (prototipo de sistema integral de gestión clínica con panel administrativo; usa datos ficticios y no está certificado para uso clínico real); A·I·BOT (asistente web de IA); SENTINEL AI (dashboard de videovigilancia y detección de eventos); Morales & Asociados (sitio web jurídico); LexPanel (panel para gestionar clientes, casos, audiencias y notas); DentalCare (gestión de clínica dental); Logistix (inventario, almacenes y despachos); FitZone (entrenamiento); Academix (gestión escolar); FinTrack (finanzas personales); NovaStay (reservas de hospedaje).
Contacto: WhatsApp +51 922 466 492; correo kathdev20@gmail.com.`;

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    },
    body: JSON.stringify(payload)
  };
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Método no permitido." });
  }
  if (typeof event.body !== "string" || !event.body.trim()) {
    return jsonResponse(400, { error: "Envía un mensaje para iniciar el chat." });
  }
  if (event.body.length > 12000) {
    return jsonResponse(413, { error: "La conversación es demasiado larga." });
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch {
    return jsonResponse(400, { error: "El formato de la solicitud no es válido." });
  }

  if (!body || typeof body !== "object" || !Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > MAX_MESSAGES) {
    return jsonResponse(400, { error: "La conversación no tiene un formato válido." });
  }

  const messages = [];
  for (const message of body.messages) {
    if (
      !message ||
      !["user", "assistant"].includes(message.role) ||
      typeof message.content !== "string" ||
      !message.content.trim() ||
      message.content.length > MAX_MESSAGE_LENGTH
    ) {
      return jsonResponse(400, { error: "Uno de los mensajes no es válido." });
    }
    messages.push({ role: message.role, content: message.content.trim() });
  }

  if (messages[messages.length - 1].role !== "user") {
    return jsonResponse(400, { error: "El último mensaje debe ser una pregunta." });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return jsonResponse(503, { error: "El asistente no está configurado todavía." });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  let groqResponse;
  try {
    groqResponse = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || DEFAULT_MODEL,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.4,
        max_tokens: 400
      }),
      signal: controller.signal
    });
  } catch (error) {
    console.error("Groq request failed:", error.message);
    return jsonResponse(502, { error: "No se pudo conectar con el asistente. Intenta de nuevo." });
  } finally {
    clearTimeout(timeout);
  }

  if (!groqResponse.ok) {
    console.error("Groq returned status:", groqResponse.status);
    return jsonResponse(502, { error: "El asistente no está disponible en este momento." });
  }

  let result;
  try {
    result = await groqResponse.json();
  } catch (error) {
    console.error("Groq returned invalid JSON:", error.message);
    return jsonResponse(502, { error: "El asistente devolvió una respuesta inválida." });
  }

  const reply = result && result.choices && result.choices[0] && result.choices[0].message && result.choices[0].message.content;
  if (typeof reply !== "string" || !reply.trim()) {
    console.error("Groq response did not contain a message.");
    return jsonResponse(502, { error: "El asistente no pudo generar una respuesta." });
  }

  return jsonResponse(200, { reply: reply.trim() });
};
