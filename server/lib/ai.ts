import OpenAI from "openai";

// the newest OpenAI model is "gpt-5.1" which was released August 7, 2025
const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function generateBusinessReport(idea: string, depth: "short" | "detailed"): Promise<any> {
  try {
    const prompt = `
      You are a business consultant. Analyze the following business idea:
      "${idea}"

      Provide a structured report in JSON format with the following fields:
      - advantages: array of strings (3-5 items)
      - risks: array of strings (3-5 items)
      - cost_estimate: object with "money" (string range), "people" (string range), "time" (string range)
      - next_steps: array of strings (3-5 actionable steps)

      ${depth === "detailed" ? "Provide detailed analysis." : "Keep it concise."}

      Respond ONLY with valid JSON.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-5.1",
      messages: [
        { role: "system", content: "You are a helpful business analyst assistant. Output JSON only." },
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error("No content generated");

    return JSON.parse(content);
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw new Error("Failed to generate report");
  }
}
