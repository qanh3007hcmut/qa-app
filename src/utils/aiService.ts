export const callGemini = async (prompt: string, systemInstruction?: string) => {
  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      body: JSON.stringify({ prompt: prompt, systemInstruction: systemInstruction }),
    });

    const data = (await response.json()).data;
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  } catch (error) {
    console.error("AI Error:", error);
    return null;
  }
};