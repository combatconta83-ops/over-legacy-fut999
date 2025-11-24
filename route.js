export async function POST(request) {
  const body = await request.json();
  const { lances } = body;

  const gols = lances.filter(l => l === 1).length;
  const prob = Math.min((gols / 8) * 100, 100);

  return new Response(JSON.stringify({ probabilidade: prob }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}