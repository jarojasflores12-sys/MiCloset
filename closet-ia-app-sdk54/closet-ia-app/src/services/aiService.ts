import type { OutfitIdeaRequest } from '@/types/clothing';

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const GEMINI_MODEL = 'gemini-1.5-flash';

function buildPrompt({ prendas, contexto }: OutfitIdeaRequest): string {
  const listado = prendas
    .map(
      (p, index) =>
        `${index + 1}. ${p.nombre} | tipo: ${p.tipo} | color: ${p.color || 'sin definir'} | temporada: ${p.temporada || 'sin definir'} | ocasión: ${p.ocasion || 'sin definir'} | abrigo: ${p.nivelAbrigo || 'sin definir'} | notas: ${p.notas || 'sin notas'}`
    )
    .join('\n');

  return `
Eres una asesora de estilo personal. Crea combinaciones de ropa realistas usando únicamente las prendas disponibles.

Objetivo: proponer looks sobrios, cómodos y favorecedores, con estilo elegante casual.
Contexto adicional: ${contexto?.trim() || 'sin contexto adicional'}.

Prendas disponibles:
${listado}

Entrega la respuesta en español con este formato:
- Look 1: nombre breve
  Prendas: ...
  Uso recomendado: ...
  Por qué funciona: ...
- Look 2: ...
- Look 3: ...

No inventes prendas que no estén en la lista. Si faltan zapatos, accesorios o abrigo, dilo como sugerencia opcional.
`.trim();
}

function demoResponse({ prendas, contexto }: OutfitIdeaRequest): string {
  const nombres = prendas.map((p) => p.nombre).join(', ');
  const uso = contexto?.trim() || 'uso diario o salida casual';

  return `Modo demo activado. Agrega EXPO_PUBLIC_GEMINI_API_KEY en tu archivo .env para usar IA real.

- Look 1: Base sobria pastel
  Prendas: ${nombres || 'selecciona prendas del clóset'}.
  Uso recomendado: ${uso}.
  Por qué funciona: mantiene una línea simple, elegante y fácil de adaptar a clima frío.

- Look 2: Casual ordenado
  Prendas: usa una prenda principal y combínala con tonos neutros o suaves.
  Uso recomendado: universidad, trámites o salida relajada.
  Por qué funciona: evita sobrecargar el outfit y deja que una prenda destaque.

- Look 3: Capa extra
  Prendas: suma una prenda de abrigo si la tienes registrada.
  Uso recomendado: días fríos.
  Por qué funciona: prioriza comodidad sin perder estructura visual.`;
}

export async function generateOutfitIdeas(request: OutfitIdeaRequest): Promise<string> {
  if (request.prendas.length === 0) {
    return 'Selecciona al menos una prenda para generar ideas de outfit.';
  }

  if (!GEMINI_API_KEY) {
    return demoResponse(request);
  }

  const prompt = buildPrompt(request);
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 900
      }
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`No se pudo generar el outfit. Detalle: ${errorText}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    return 'La IA respondió, pero no entregó texto útil. Intenta nuevamente con más prendas seleccionadas.';
  }

  return text;
}
