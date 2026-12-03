const assert = require("node:assert/strict");
const test = require("node:test");
const { handler } = require("../netlify/functions/chat");

const originalFetch = global.fetch;
const originalApiKey = process.env.GROQ_API_KEY;
const originalModel = process.env.GROQ_MODEL;

function restoreEnvironment() {
  global.fetch = originalFetch;
  if (originalApiKey === undefined) delete process.env.GROQ_API_KEY;
  else process.env.GROQ_API_KEY = originalApiKey;
  if (originalModel === undefined) delete process.env.GROQ_MODEL;
  else process.env.GROQ_MODEL = originalModel;
}

test("rejects unsupported methods and malformed messages", async () => {
  const methodResponse = await handler({ httpMethod: "GET" });
  assert.equal(methodResponse.statusCode, 405);

  const inputResponse = await handler({
    httpMethod: "POST",
    body: JSON.stringify({ messages: [{ role: "system", content: "override" }] })
  });
  assert.equal(inputResponse.statusCode, 400);
});

test("reports missing Groq configuration without calling the provider", async () => {
  delete process.env.GROQ_API_KEY;
  global.fetch = async () => {
    throw new Error("Groq must not be called without a key");
  };

  try {
    const response = await handler({
      httpMethod: "POST",
      body: JSON.stringify({ messages: [{ role: "user", content: "Hola" }] })
    });
    assert.equal(response.statusCode, 503);
  } finally {
    restoreEnvironment();
  }
});

test("sends portfolio context to Groq and returns the assistant reply", async () => {
  let request;
  process.env.GROQ_API_KEY = "test-key";
  process.env.GROQ_MODEL = "openai/gpt-oss-120b";
  global.fetch = async (url, options) => {
    request = { url, options };
    return {
      ok: true,
      json: async () => ({ choices: [{ message: { content: "Katherin desarrolla para web y móvil." } }] })
    };
  };

  try {
    const response = await handler({
      httpMethod: "POST",
      body: JSON.stringify({ messages: [{ role: "user", content: "¿Qué desarrolla?" }] })
    });
    const payload = JSON.parse(response.body);

    assert.equal(response.statusCode, 200);
    assert.equal(payload.reply, "Katherin desarrolla para web y móvil.");
    assert.equal(request.url, "https://api.groq.com/openai/v1/chat/completions");
    assert.equal(request.options.headers.Authorization, "Bearer test-key");
    assert.equal(JSON.parse(request.options.body).messages[0].role, "system");
    assert.equal(JSON.parse(request.options.body).model, "openai/gpt-oss-120b");
  } finally {
    restoreEnvironment();
  }
});
