// 오프라인 지원: 인터넷이 되는 곳에서 한 번 열어 두면 이후엔 인터넷 없이도 열려요.
// index.html을 고쳐서 다시 올릴 때는 아래 버전 숫자를 올려 주세요.
const V = "studylog-v2";
const FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  // 파일 하나가 없어도 설치가 실패하지 않게 하나씩 저장
  e.waitUntil(
    caches.open(V)
      .then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 저장된 것을 먼저 보여 주고, 인터넷이 되면 뒤에서 새로 받아 둠 (글꼴 포함)
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => {
      if (r && (r.ok || r.type === "opaque")) c.put(e.request, r.clone());
      return r;
    }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const r = await net;
    if (r) return r;
    // 인터넷이 없고 저장본도 없으면, 페이지 이동은 저장해 둔 앱 화면으로 연결
    if (e.request.mode === "navigate") {
      return (await c.match("./index.html")) || (await c.match("./")) || Response.error();
    }
    return Response.error();
  }));
});
