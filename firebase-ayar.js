// Firebase web ayarı (2026-12-05). Gizli değil: erişimi Firestore kuralları korur (firestore.rules).
// Anıl yemek için ayrı Firebase projesi açınca Proje ayarları → Web uygulaması → config buraya yapıştırılır.
window.FB_AYAR = {
  apiKey: "AIzaSyDTCxh_lTWHRSpYZAhe26vSDnGCepz2c44",
  authDomain: "yemek-listesi-a7633.firebaseapp.com",
  projectId: "yemek-listesi-a7633",
  storageBucket: "yemek-listesi-a7633.firebasestorage.app",
  messagingSenderId: "80853285244",
  appId: "1:80853285244:web:9a8455716794c5f7f24cf9"
};

// Firebase'i yalnız gerektiğinde, CDN'den yükler. İnternet yoksa hata verir; uygulamalar bunu yakalar.
window.fbAc = (() => {
  let p = null;
  const V = "10.12.2", U = m => `https://www.gstatic.com/firebasejs/${V}/firebase-${m}.js`;
  return (auth) => {
    if (!window.FB_AYAR) return Promise.reject(new Error("Firebase ayarı yok"));
    if (!p) p = Promise.all([import(U("app")), import(U("firestore"))]).then(([a, fs]) => {
      const app = a.initializeApp(window.FB_AYAR);
      return { app, fs, db: fs.getFirestore(app) };
    }).catch(e => { p = null; throw e });
    if (!auth) return p;
    return p.then(o => import(U("auth")).then(au => ({ ...o, au, auth: au.getAuth(o.app) })));
  };
})();
