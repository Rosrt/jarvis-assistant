// Cloudflare Worker that keeps the NVIDIA key off the phone.
// Secrets: NVIDIA_API_KEY, ACCESS_CODE. Variable: NVIDIA_MODEL.
const ORIGIN = 'https://rosrt.github.io';
const cors = {
  'Access-Control-Allow-Origin': ORIGIN,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Access-Code'
};
const json = (body, status = 200) => Response.json(body, {status, headers: cors});

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, {headers: cors});
    if (request.method !== 'POST') return json({error: 'POST only'}, 405);
    if (!env.ACCESS_CODE || request.headers.get('X-Access-Code') !== env.ACCESS_CODE)
      return json({error: 'Wrong access code'}, 401);
    let messages;
    try { ({messages} = await request.json()); } catch (e) {}
    if (!Array.isArray(messages) || JSON.stringify(messages).length > 20000)
      return json({error: 'Bad request'}, 400);
    const res = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {Authorization: 'Bearer ' + env.NVIDIA_API_KEY, 'Content-Type': 'application/json'},
      body: JSON.stringify({model: env.NVIDIA_MODEL, messages, max_tokens: 500})
    });
    if (!res.ok) return json({error: 'NVIDIA returned ' + res.status}, 502);
    const data = await res.json();
    return json({answer: data.choices?.[0]?.message?.content || ''});
  }
};
