type Step = {
  type: string;
  content?: { type: string; text?: string }[];
};

const url = "https://generativelanguage.googleapis.com/v1beta/interactions";

export async function askIa(input: string) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY ?? "",
    },
    body: JSON.stringify({ model: "gemini-3.5-flash-lite", input }),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) {
    throw new Error(`Gemini answered ${response.status}`);
  }
  const data = (await response.json()) as { steps: Step[] };
  const answer = data.steps.find((step) => step.type === "model_output");
  return answer?.content?.[0]?.text ?? "";
}
