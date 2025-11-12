const fetch = global.fetch || require('node-fetch');

async function generateResponse(prompt, opts = {}) {
  const host = process.env.OLLAMA_HOST;
  const model = process.env.OLLAMA_MODEL || 'llama3.1:8b';
  if (!host) {
    // Mock response for dev environments
    return `(mock) Ik hoor je: ${prompt}`;
  }
  try {
    const res = await fetch(`${host}/v1/complete?model=${encodeURIComponent(model)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });
    if (!res.ok) throw new Error(`Ollama returned ${res.status}`);
    const data = await res.json();
    // Adapt to possible response shapes
    return data?.completion || data?.text || JSON.stringify(data);
  } catch (err) {
    console.error('Ollama error', err.message);
    return `(ollama error) ${err.message}`;
  }
}

module.exports = { generateResponse };
