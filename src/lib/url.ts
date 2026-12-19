// 產生含 base path 的站內連結，部署在 GitHub 子路徑或自訂網域都能正確運作
export function u(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}` || '/';
}

// 絕對網址（給 canonical、Open Graph、JSON-LD 使用）
export function abs(path = '/', site?: URL): string {
  const origin = (site?.toString() || import.meta.env.SITE || '').replace(/\/+$/, '');
  return `${origin}${u(path)}`;
}

export function formatDate(d: Date): string {
  return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
}
