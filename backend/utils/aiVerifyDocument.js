const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function aiVerifyDocument({ filename, number, expiryDate }) {
  const prompt = `
You are an AI legal document verification system.

Input:
- Filename: ${filename}
- Document Number: ${number}
- Expiry Date: ${expiryDate}

Tasks:
1. Infer the document type from the filename and data
2. Verify validity based on standard rules
3. Explain reasoning clearly

Return STRICT JSON:
{
  "documentType": "",
  "status": "Verified or Failed",
  "details": []
}
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0,
  });

  return JSON.parse(response.choices[0].message.content);
}

module.exports = aiVerifyDocument;
