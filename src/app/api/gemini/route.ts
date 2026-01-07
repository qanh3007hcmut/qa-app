import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { prompt, systemInstruction } = await request.json();
  const apiKey = process.env.GEMINI_API_KEY;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: systemInstruction ? { parts: [{ text: systemInstruction }] } : undefined,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API Error: ${apiKey}`);
    }
    
    const data = await response.json();
    return NextResponse.json({ data: data }, { status: 200 });
} catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}