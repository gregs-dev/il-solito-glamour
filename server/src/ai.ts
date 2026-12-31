type Step = {
  type: string;
  content?: { type: string; text?: string }[];
};

const url = "https://generativelanguage.googleapis.com/v1beta/interactions";

const maxTries = 3;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// o Gemini às vezes fica lotado (erro 5xx) por um instante: vale insistir
async function callGemini(input: string) {
  // um limite só: os 20 segundos valem para todas as tentativas juntas
  const signal = AbortSignal.timeout(20000);

  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY ?? "",
      },
      body: JSON.stringify({ model: "gemini-3.5-flash-lite", input }),
      signal,
    });
    if (response.status < 500 || attempt === maxTries) return response;

    await wait(attempt * 700);
  }
}

export async function askIa(input: string) {
  const response = await callGemini(input);
  if (!response.ok) {
    throw new Error(`Gemini answered ${response.status}`);
  }
  const data = (await response.json()) as { steps: Step[] };
  const answer = data.steps.find((step) => step.type === "model_output");
  return answer?.content?.[0]?.text ?? "";
}
