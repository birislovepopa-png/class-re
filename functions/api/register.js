import { json, body, validDevice, getPlayer } from "./_utils.js";
export async function onRequestPost({ request, env }) {
  const data = await body(request);
  const name = String(data.name || "").trim().replace(/\s+/g, " ");
  const classCode = String(data.classCode || "").trim();
  if (!validDevice(data.deviceId)) return json({ error: "Не удалось определить устройство. Обнови страницу." }, 400);
  if (name.length < 2 || name.length > 32) return json({ error: "Имя должно содержать от 2 до 32 символов." }, 400);
  if (!env.CLASS_CODE) return json({ error: "Организатор ещё не настроил код класса в Cloudflare." }, 503);
  if (classCode !== env.CLASS_CODE) return json({ error: "Неверный код приглашения класса." }, 403);
  const existing = await getPlayer(env, data.deviceId);
  if (existing) return json({ player: existing, alreadyRegistered: true });
  try {
    await env.DB.prepare("INSERT INTO players (device_id, name, balance, earned, last_work, created_at) VALUES (?, ?, 10000, 0, 0, ?)")
      .bind(data.deviceId, name, Date.now()).run();
  } catch (e) { return json({ error: "Не удалось создать профиль. Возможно, это имя или устройство уже занято." }, 409); }
  return json({ player: await getPlayer(env, data.deviceId), alreadyRegistered: false }, 201);
}
