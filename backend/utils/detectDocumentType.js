const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function detectDocumentType(filename) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: `Detect document type from filename: ${filename}. Return passport, id, or unknown.`,
      },
    ],
  });

  return response.choices[0].message.content.trim().toLowerCase();
}

module.exports = detectDocumentType;
