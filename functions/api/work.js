import { json, body, validDevice, getPlayer } from "./_utils.js";
const COOLDOWN = 120000;
export async function onRequestPost({ request, env }) {
  const data = await body(request);
  if (!validDevice(data.deviceId)) return json({ error: "Некорректный идентификатор устройства." }, 400);
  const player = await getPlayer(env, data.deviceId);
  if (!player) return json({ error: "Сначала зарегистрируйся." }, 401);
  const now = Date.now();
  const state = await env.DB.prepare("SELECT last_work FROM players WHERE device_id = ?").bind(data.deviceId).first();
  const wait = COOLDOWN - (now - Number(state.last_work || 0));
  if (wait > 0) return json({ error: `Подработка доступна через ${Math.ceil(wait / 1000)} сек.` }, 429);
  await env.DB.prepare("UPDATE players SET balance = balance + 300, earned = earned + 300, last_work = ? WHERE device_id = ?").bind(now, data.deviceId).run();
  const updated = await getPlayer(env, data.deviceId);
  return json({ balance: updated.balance, earned: updated.earned });
}
