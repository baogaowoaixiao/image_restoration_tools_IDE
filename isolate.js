// 仅为本项目首页开启共享内存，不拦截样图、模型或其他站点的请求。
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.mode !== 'navigate') return;
  const url = new URL(req.url);
  const base = new URL(self.registration.scope);
  if (url.origin !== base.origin || ![base.pathname,base.pathname+'index.html'].includes(url.pathname)) return;
  event.respondWith(fetch(req).then(response => {
    if (!response.ok || response.redirected) return response;
    const headers = new Headers(response.headers);
    headers.set('Cross-Origin-Opener-Policy','same-origin');
    headers.set('Cross-Origin-Embedder-Policy','require-corp');
    return new Response(response.body,{status:response.status,headers});
  }));
});
