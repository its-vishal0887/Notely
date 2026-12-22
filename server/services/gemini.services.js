const MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.1-flash-lite"];
const MAX_ATTEMPTS = 2;
const REQUEST_TIMEOUT_MS = 120_000;
const RETRYABLE = [429, 500, 503, 504];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function callGemini(options) {
  let lastError;

  for (const model of MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      let res;
      try {
        res = await fetch(url, {
          ...options,
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        });
        if (res.ok) return await res.json();

        lastError = new Error(`${model} ${res.status}: ${await res.text()}`);
        lastError.statusCode = res.status;
      } catch (error) {
        lastError = error;
        if (error.name === "TimeoutError") break; // try the next model
      }

      if (res?.status === 404) break; // model unavailable
      if (res && !res.ok && !RETRYABLE.includes(res.status)) throw lastError;
      if (attempt < MAX_ATTEMPTS - 1) await sleep(1000 * (attempt + 1));
    }
  }

  throw lastError;
}

const generateGeminiRes = async (prompt) => {
  try {
    const data = await callGemini({
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          maxOutputTokens: 16384,
        },
      }),
    });

    const candidate = data.candidates?.[0];
    const text = candidate?.content?.parts
      ?.filter((p) => !p.thought)
      .map((p) => p.text ?? "")
      .join("");

    if (candidate?.finishReason === "MAX_TOKENS") {
      throw new Error("Gemini response was cut off (MAX_TOKENS)");
    }
    if (!text) {
      const reason = candidate?.finishReason ?? data.promptFeedback?.blockReason;
      throw new Error(`No text returned from Gemini (${reason ?? "unknown reason"})`);
    }

    return JSON.parse(text);
  } catch (e) {
    console.error("Gemini Fetch Error:", e.message);
    const timedOut = e.name === "TimeoutError";
    const error = new Error(
      timedOut ? "Gemini API request timed out. Please try again." : "Gemini API request failed",
      { cause: e }
    );
    error.statusCode = timedOut ? 504 : e.statusCode ?? 500;
    throw error;
  }
};

module.exports = generateGeminiRes;