import { json, body, validDevice, getPlayer } from "./_utils.js";
export async function onRequestPost({ request, env }) {
  const data = await body(request);
  if (!validDevice(data.deviceId)) return json({ error: "Некорректный идентификатор устройства." }, 400);
  const player = await getPlayer(env, data.deviceId);
  if (!player) return json({ error: "Профиль не найден. Зарегистрируйся заново." }, 404);
  return json({ player });
}
