export function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
export async function body(request) {
  try { return await request.json(); } catch { return {}; }
}
export function validDevice(id) { return typeof id === "string" && /^[a-f0-9-]{36}$/i.test(id); }
export async function getPlayer(env, deviceId) {
  return env.DB.prepare("SELECT device_id, name, balance, earned FROM players WHERE device_id = ?").bind(deviceId).first();
}
