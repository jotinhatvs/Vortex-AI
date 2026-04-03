export default async function handler(req, res) {
  const API_KEY = process.env.OPENAI_API_KEY;

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  try {
    const { messages, mode } = req.body;

    let systemPrompt = "Você é um assistente inteligente.";

    if (mode === "tech") {
      systemPrompt = "Responda como um especialista em tecnologia, direto e avançado.";
    }

    if (mode === "vendedor") {
      systemPrompt = "Você é extremamente persuasivo e convincente.";
    }

    if (mode === "zoeiro") {
      systemPrompt = "Responda com humor, gírias e estilo descontraído.";
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: [
          { role: "system", content: systemPrompt },
          ...messages
        ]
      })
    });

    const data = await response.json();

    res.status(200).json({
      reply: data.output?.[0]?.content?.[0]?.text || "Erro"
    });

  } catch (err) {
    res.status(500).json({ error: "Erro no servidor" });
  }
}