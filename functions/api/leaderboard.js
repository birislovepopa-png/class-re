import { json } from "./_utils.js";
export async function onRequestGet({ env }) {
  const result = await env.DB.prepare("SELECT name, earned FROM players ORDER BY earned DESC, created_at ASC LIMIT 100").all();
  return json({ players: result.results || [] });
}
