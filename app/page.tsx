"use client";

import React, { useState } from "react";

export default function ComboPage() {
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : "https://combo-lac-six.vercel.app/";
    const shareText =
      "ਰੂਪਨਗਰ ਸਵੀਪ ₹50,000 ਮੁਕਾਬਲਾ ਵੀਡੀਓ, ਤਾਜ਼ਾ ਗਰਮ ਗੁੜ (35 ਕਿਲੋਮੀਟਰ) ਅਤੇ ਦਿਲਜੀਤ ਕੰਸਰਟ ਕਾਂਬੋ — ਸ਼ੇਅਰ ਕਰੋ ਅਤੇ ਲੱਕੀ ਪ੍ਰਾਈਜ਼ ਜਿੱਤੋ!";

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Combo — ਸ੍ਰੀ ਚਮਕੌਰ ਸਾਹਿਬ / ਰੂਪਨਗਰ",
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // fallback below
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("ਲਿੰਕ ਕਾਪੀ ਹੋ ਗਿਆ");
    } catch {
      showToast("ਲਿੰਕ ਸ਼ੇਅਰ ਕਰਨ ਲਈ ਤਿਆਰ ਹੈ");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1428] text-slate-50 antialiased">
      <header className="sticky top-0 z-40 bg-[#0a1428]/95 backdrop-blur-md border-b border-[#ffd700]/35 shadow-lg">
        <div className="max-w-lg mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ffd700] to-amber-500 flex items-center justify-center text-[#0a1428] font-black text-lg shadow">
              C
            </div>
            <div>
              <span className="block font-black text-lg tracking-wider leading-none text-[#ffd700]">
                Combo
              </span>
              <span className="block text-[11px] font-medium text-blue-200/90 mt-0.5">
                ਸ੍ਰੀ ਚਮਕੌਰ ਸਾਹਿਬ • ਰੂਪਨਗਰ
              </span>
            </div>
          </a>
          <a
            href="#services"
            className="px-3 py-1.5 rounded-full bg-[#112244] border border-[#ffd700]/35 text-[#ffd700] text-[11px] font-bold hover:bg-[#183163] transition shrink-0"
          >
            ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ↓
          </a>
        </div>
      </header>

      <main id="top" className="max-w-lg mx-auto px-4 pt-4 pb-12 space-y-6">
        <section className="bg-[#112244] rounded-3xl p-4 sm:p-5 border border-[#ffd700]/35 shadow-2xl space-y-4">
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffd700]/15 border border-[#ffd700]/45 text-[#ffd700] text-xs font-bold text-center">
              ਸਵੀਪ ਰੂਪਨਗਰ • ਸਰਕਾਰੀ ਜਾਣਕਾਰੀ ਵੀਡੀਓ
            </span>
          </div>

          <h1 className="text-lg sm:text-xl font-black text-white text-center leading-snug">
            ਜ਼ਿਲ੍ਹਾ ਚੋਣ ਦਫ਼ਤਰ, ਰੂਪਨਗਰ —{" "}
            <span className="text-[#ffd700]">
              ਇੰਸਟਾਗ੍ਰਾਮ ਰੀਲ ਬਣਾਉਣ ਦਾ ਮੁਕਾਬਲਾ (₹50,000 ਤੱਕ ਦੇ ਇਨਾਮ)
            </span>
          </h1>

          <div className="relative w-full max-w-[260px] mx-auto aspect-[9/16] bg-[#070f1f] rounded-2xl overflow-hidden border-2 border-[#ffd700]/45 shadow-2xl">
            <video
              className="w-full h-full object-cover"
              controls
              playsInline
              preload="metadata"
              src="/Video_1.mp4"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-gradient-to-br from-[#ffd700] to-amber-500 text-[#0a1428] rounded-2xl p-2 text-center shadow">
              <div className="text-[11px] font-extrabold leading-tight">ਪਹਿਲਾ ਇਨਾਮ</div>
              <div className="text-sm font-black mt-0.5">₹50,000</div>
            </div>
            <div className="bg-white text-[#0a1428] rounded-2xl p-2 text-center shadow">
              <div className="text-[11px] font-extrabold text-slate-600 leading-tight">ਦੂਜਾ ਇਨਾਮ</div>
              <div className="text-sm font-black mt-0.5">₹25,000</div>
            </div>
            <div className="bg-white text-[#0a1428] rounded-2xl p-2 text-center shadow">
              <div className="text-[11px] font-extrabold text-slate-600 leading-tight">ਤੀਜਾ ਇਨਾਮ</div>
              <div className="text-sm font-black mt-0.5">₹10,000</div>
            </div>
          </div>

          <p className="text-center text-xs font-bold text-blue-100">
            ਆਖ਼ਰੀ ਮਿਤੀ: <span className="text-[#ffd700]">5 ਜਨਵਰੀ 2027, ਰਾਤ 11:59 ਵਜੇ ਤੱਕ</span>
          </p>

          <p className="text-xs text-blue-100/95 text-center leading-relaxed bg-[#0a1428]/75 rounded-xl p-3 border border-blue-800/70">
            ਨੋਟ: ਇਹ ਸਿਰਫ਼ ਜਾਣਕਾਰੀ ਸਾਂਝੀ ਕਰਨ ਲਈ ਹੈ। ਅਧਿਕਾਰਤ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਫਾਰਮ:{" "}
            <a
              href="https://forms.gle/1R62EUiz7U48Y1yJ8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ffd700] font-bold underline underline-offset-2 break-all"
            >
              forms.gle/1R62EUiz7U48Y1yJ8
            </a>
          </p>

          <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white rounded-2xl p-3 text-center font-extrabold text-sm shadow-lg">
            ਇਸ ਪੇਜ ਨੂੰ ਵੱਧ ਤੋਂ ਵੱਧ ਸ਼ੇਅਰ ਕਰਨ ਵਾਲੇ ਨੂੰ ਮਿਲੇਗਾ ਇੱਕ ਲੱਕੀ ਪ੍ਰਾਈਜ਼
          </div>

          <div className="space-y-3 pt-1">
            <a
              href="#order-food"
              className="flex items-center justify-center w-full bg-red-600 hover:bg-red-500 text-white font-black text-base py-3.5 px-5 rounded-full shadow-lg"
            >
              ਫਾਸਟ ਫੂਡ ਆਰਡਰ ਕਰੋ
            </a>
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center justify-center w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-base py-3.5 px-5 rounded-full shadow-lg cursor-pointer"
            >
              ਸ਼ੇਅਰ ਕਰੋ ਅਤੇ ਲੱਕੀ ਪ੍ਰਾਈਜ਼ ਜਿੱਤੋ
            </button>
          </div>
        </section>

        <section
          id="order-food"
          className="relative bg-[#112244] rounded-3xl p-5 border border-[#ffd700]/35 shadow-xl space-y-4"
        >
          <div
            title="ਤਾਜ਼ਾ ਗੁੜ ਦੀ ਗੱਚਕ"
            className="absolute top-3.5 right-3.5 w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-400/50 flex items-center justify-center shadow"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-amber-300" fill="currentColor">
              <rect x="3" y="6" width="18" height="12" rx="2" fill="currentColor" opacity="0.25" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="8" cy="10" r="1.2" />
              <circle cx="13" cy="9.5" r="1.1" />
              <circle cx="16.5" cy="12" r="1.2" />
              <circle cx="10.5" cy="14" r="1.2" />
              <circle cx="14.5" cy="14.5" r="1" />
            </svg>
          </div>

          <div className="pr-9">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/45 text-amber-300 text-xs font-bold mb-2">
              ਸਰਦੀਆਂ ਦਾ ਖ਼ਾਸ ਤੋਹਫ਼ਾ • 35 ਕਿਲੋਮੀਟਰ ਡਿਲੀਵਰੀ
            </span>
            <h2 className="text-xl font-black text-[#ffd700] leading-snug">
              ਤਾਜ਼ਾ ਗਰਮ ਗੁੜ — ਸਿੱਧਾ ਘੁਲਾੜੀ ਤੋਂ
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/90 mt-1.5 leading-relaxed">
              ਸ੍ਰੀ ਚਮਕੌਰ ਸਾਹਿਬ ਅਤੇ ਰੋਪੜ ਦੇ ਆਸ-ਪਾਸ 35 ਕਿਲੋਮੀਟਰ ਦੇ ਇਲਾਕੇ ਵਿੱਚ ਤਾਜ਼ਾ ਦੇਸੀ ਗਰਮ ਗੁੜ ਅਤੇ ਸ਼ੱਕਰ।
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            <div className="bg-[#0a1428]/85 rounded-2xl p-3.5 border border-amber-500/30 text-sm font-bold text-white">
              ਸ਼ੁੱਧ ਦੇਸੀ ਗਰਮ ਗੁੜ (1 ਕਿਲੋ / 2 ਕਿਲੋ)
            </div>
            <div className="bg-[#0a1428]/85 rounded-2xl p-3.5 border border-amber-500/30 text-sm font-bold text-white">
              ਸਰਦੀਆਂ ਵਾਲਾ ਮਸਾਲਾ ਗੁੜ (ਸੌਂਫ਼, ਅਜਵਾਇਣ ਅਤੇ ਮੂੰਗਫਲੀ)
            </div>
            <div className="bg-[#0a1428]/85 rounded-2xl p-3.5 border border-amber-500/30 text-sm font-bold text-white">
              ਤਾਜ਼ਾ ਦੇਸੀ ਸ਼ੱਕਰ + ਗੁੜ ਕਾਂਬੋ
            </div>
          </div>

          <div className="bg-amber-500/15 border border-amber-400/35 rounded-xl p-3 text-center text-xs text-amber-200 font-bold">
            ਪ੍ਰੀ-ਆਰਡਰ ਟਾਈਮਿੰਗ: ਸ਼ਾਮ 4:00 ਵਜੇ ਵਾਲੇ ਬੈਚ ਲਈ ਦੁਪਹਿਰ 2:30 ਵਜੇ ਤੱਕ ਬੁੱਕ ਕਰੋ।
          </div>

          <button
            type="button"
            onClick={() => showToast("ਆਰਡਰ ਬੇਨਤੀ ਦਰਜ ਕਰਨ ਲਈ ਸੇਵਾਵਾਂ ਸੈਕਸ਼ਨ ਦੇਖੋ")}
            className="bg-gradient-to-br from-[#ffd700] to-amber-500 text-[#0a1428] font-black text-base py-3.5 px-6 rounded-full w-full shadow-lg hover:brightness-110 transition cursor-pointer"
          >
            ਗਰਮ ਗੁੜ ਆਰਡਰ ਕਰੋ
          </button>
        </section>

        <section className="relative bg-[#112244] rounded-3xl p-5 border border-[#ffd700]/35 shadow-xl space-y-4">
          <div
            title="Hotel Room Stay"
            className="absolute top-3.5 right-3.5 w-7 h-7 rounded-lg bg-[#ffd700]/15 border border-[#ffd700]/50 flex items-center justify-center shadow"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#ffd700]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" />
              <path d="M3 14h18" />
              <path d="M6 10V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3" />
              <path d="M13 10V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3" />
            </svg>
          </div>

          <div className="text-center pr-6">
            <span className="inline-block px-3 py-1 rounded-full bg-red-500/20 border border-red-400/45 text-red-300 text-[10px] font-extrabold uppercase tracking-wider mb-2">
              31 DEC LUDHIANA CONCERT
            </span>
            <h2 className="text-xl font-black text-white leading-tight">
              Diljit Dosanjh — <span className="text-[#ffd700]">RuPay AURA India Tour Finale</span>
            </h2>
          </div>

          <div className="space-y-2.5">
            <div className="bg-[#0a1428]/85 rounded-2xl p-3.5 border border-blue-800/70 text-sm font-bold text-white">
              Punjabi Pagg (Pagg Styling)
            </div>
            <div className="bg-[#0a1428]/85 rounded-2xl p-3.5 border border-blue-800/70 text-sm font-bold text-white">
              Chashma &amp; Concert Kit (T-shirt / Winter Hoodie)
            </div>
            <div className="bg-[#0a1428]/85 rounded-2xl p-3.5 border border-blue-800/70 flex items-center justify-between gap-2 text-sm font-bold text-white">
              <span>OYO Hotel (Venue ton 2–8 minute)</span>
              <span className="text-[10px] font-black bg-gradient-to-br from-[#ffd700] to-amber-500 text-[#0a1428] px-2 py-0.5 rounded-md shrink-0">
                COMBO31
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <a
              href="/ludhiana_concert.html"
              className="bg-gradient-to-br from-[#ffd700] to-amber-500 text-[#0a1428] font-black text-sm py-3 px-4 rounded-full flex items-center justify-center shadow-lg hover:brightness-110 transition"
            >
              Book Concert Combo
            </a>
            <button
              type="button"
              onClick={() => showToast("COMBO31 ਪੈਕਜ ਉਪਲਬਧ ਹੈ")}
              className="bg-[#0a1428] border border-[#ffd700]/50 text-[#ffd700] font-black text-sm py-3 px-4 rounded-full flex items-center justify-center hover:bg-[#162b56] transition cursor-pointer"
            >
              COMBO31 Details
            </button>
          </div>
        </section>

        <section
          id="services"
          className="bg-[#112244] rounded-3xl p-4 sm:p-5 border border-[#ffd700]/35 shadow-2xl space-y-3"
        >
          <h2 className="text-lg sm:text-xl font-black text-[#ffd700] text-center">
            Combo ਸੇਵਾਵਾਂ ਡਾਇਰੈਕਟਰੀ
          </h2>

          <div className="grid grid-cols-1 gap-2.5">
            <div className="bg-[#0a1428]/85 rounded-2xl p-3.5 border border-blue-800/70">
              <div className="text-sm font-bold text-white">ਵਾਹਨ ਬੀਮਾ ਅਤੇ ਪਾਸਿੰਗ ਸਹਾਇਤਾ</div>
              <div className="text-xs text-blue-200/80 mt-0.5">
                ਮੋਟਰ, ਸਿਹਤ ਅਤੇ ਜੀਵਨ ਬੀਮਾ — ਬਿਨਾਂ ਦਫ਼ਤਰ ਭਟਕੇ ਮਦਦ।
              </div>
            </div>
            <div className="bg-[#0a1428]/85 rounded-2xl p-3.5 border border-blue-800/70">
              <div className="text-sm font-bold text-white">PAN ਕਾਰਡ ਸੇਵਾਵਾਂ</div>
              <div className="text-xs text-blue-200/80 mt-0.5">
                ਨਵੀਂ ਅਰਜ਼ੀ, ਅਪਡੇਟ ਅਤੇ ਲਿੰਕਿੰਗ ਮਾਰਗਦਰਸ਼ਨ।
              </div>
            </div>
            <div className="bg-[#0a1428]/85 rounded-2xl p-3.5 border border-blue-800/70">
              <div className="text-sm font-bold text-white">ਆਟੋ ਸਪੇਅਰ ਪਾਰਟਸ, ਫੁੱਟਵੀਅਰ ਅਤੇ ਐਕਸੈਸਰੀਜ਼</div>
              <div className="text-xs text-blue-200/80 mt-0.5">
                ਸਥਾਨਕ ਕੰਬੋ ਡੀਲਾਂ ਅਤੇ ਹਾਈਪਰਲੋਕਲ ਡਿਲੀਵਰੀ।
              </div>
            </div>
          </div>
        </section>

        <footer className="pt-5 border-t border-blue-900/70 text-center space-y-1">
          <p className="text-sm font-extrabold text-[#ffd700]">
            Combo — ਸ੍ਰੀ ਚਮਕੌਰ ਸਾਹਿਬ / ਰੂਪਨਗਰ
          </p>
          <p className="text-[11px] text-blue-300/75">
            ਤਾਜ਼ਾ ਗਰਮ ਗੁੜ • ਫਾਸਟ ਫੂਡ • ਲੁਧਿਆਣਾ ਕੰਸਰਟ ਕਾਂਬੋ
          </p>
        </footer>
      </main>

      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-[#112244] text-[#ffd700] border border-[#ffd700]/60 text-xs font-bold px-4 py-2.5 rounded-full shadow-2xl z-50 text-center max-w-[90vw]">
          {toast}
        </div>
      )}
    </div>
  );
}
