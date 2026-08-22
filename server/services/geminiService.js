const model = () => process.env.GEMINI_MODEL || "gemini-3.6-flash";

async function generateJson(prompt, schema) {
  if (!process.env.GEMINI_API_KEY)
    throw Object.assign(new Error("Gemini is not configured. Add GEMINI_API_KEY to server/.env."), {
      statusCode: 503,
      code: "GEMINI_NOT_CONFIGURED",
    });
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model()}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          response_mime_type: "application/json",
          response_schema: schema,
        },
      }),
    },
  );
  if (!response.ok) {
    const detail = await response.text();
    const message = response.status === 401 || response.status === 403
      ? "Gemini rejected the API key. Verify GEMINI_API_KEY in server/.env."
      : `Gemini analysis request failed (HTTP ${response.status}): ${detail.slice(0, 300)}`;
    throw Object.assign(new Error(message), { statusCode: 502, code: "GEMINI_REQUEST_FAILED" });
  }
  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text)
    throw Object.assign(new Error("Gemini returned no structured response."), {
      statusCode: 502,
      code: "GEMINI_INVALID_RESPONSE",
    });
  try {
    return JSON.parse(text);
  } catch {
    throw Object.assign(new Error("Gemini returned invalid JSON."), {
      statusCode: 502,
      code: "GEMINI_INVALID_RESPONSE",
    });
  }
}

module.exports = { generateJson };
