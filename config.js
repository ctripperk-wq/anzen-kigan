// 接続先。publishable key は画面から使う公開用の鍵。secret / service_role の鍵や合言葉は絶対に入れない。
const KIGAN_URL = 'https://qfjfeywptmklucoewhhi.supabase.co';
const KIGAN_KEY = 'sb_publishable_R45Aza_ba_Aq6XvhZRj1ag_1EPsuoNi';

async function kiganCall(fn, args) {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 15000);
  try {
    const r = await fetch(`${KIGAN_URL}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: KIGAN_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
      signal: stop.signal,
    });
    const text = await r.text();
    if (!r.ok) throw new Error(text);
    return text ? JSON.parse(text) : null;
  } finally {
    clearTimeout(timer);
  }
}
