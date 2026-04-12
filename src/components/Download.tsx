export default function Download() {
  return (
    <section id="download" className="py-24 relative overflow-hidden">
      {/* Big glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] bg-gradient-radial from-[#C8860A]/10 via-[#C8860A]/4 to-transparent rounded-full" />
      </div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C8860A]/30 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="badge mb-6">🚀 متاح الآن</div>

        <h2 className="text-4xl md:text-6xl font-black text-[#F5E6C8] mb-6 leading-tight">
          ابدأ مغامرتك التراثية{" "}
          <span className="gradient-text">اليوم</span>
        </h2>

        <p className="text-[#F5E6C8]/55 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          رَحّال مجاني تماماً. حمّل التطبيق الآن وابدأ تكتشف التراث القريب منك،
          اربح نقاطك الأولى، وكن جزءاً من المجتمع اللي يحافظ على هويتنا.
        </p>

        {/* Download buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <a
            href="#"
            className="flex items-center gap-3 bg-[#F5E6C8] text-[#0D0700] px-6 py-3.5 rounded-2xl font-bold hover:bg-white transition-colors group"
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-right">
              <div className="text-xs opacity-70">حمّل من</div>
              <div className="text-sm font-black">App Store</div>
            </div>
          </a>

          <a
            href="#"
            className="flex items-center gap-3 bg-[#F5E6C8] text-[#0D0700] px-6 py-3.5 rounded-2xl font-bold hover:bg-white transition-colors group"
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.18 23.76c.3.17.64.24.99.19l12.5-12.5L13 7.82 3.18 23.76zm15.8-9.12l-2.96-2.96-3.08 3.08 2.96 2.96c.41.41 1.08.41 1.49 0l1.59-1.59c.41-.41.41-1.08 0-1.49zm-9.22-4.13L2.23 1.97C2.07 2.27 2 2.62 2 3v18c0 .38.07.73.23 1.03l9.53-9.52zm9.22-4.12c.41-.41.41-1.08 0-1.49L17.4 3.31c-.41-.41-1.08-.41-1.49 0L13 6.22l3.08 3.08 2.7-2.71z" />
            </svg>
            <div className="text-right">
              <div className="text-xs opacity-70">حمّل من</div>
              <div className="text-sm font-black">Google Play</div>
            </div>
          </a>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap gap-6 justify-center text-sm text-[#F5E6C8]/40">
          <div className="flex items-center gap-2">
            <span className="text-[#F5C842]">✓</span>
            <span>مجاني تماماً</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#F5C842]">✓</span>
            <span>بدون إعلانات مزعجة</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#F5C842]">✓</span>
            <span>خصوصيتك محفوظة</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#F5C842]">✓</span>
            <span>+10,000 مستخدم نشط</span>
          </div>
        </div>

        {/* App rating */}
        <div className="mt-10 inline-flex items-center gap-3 bg-[#1A0E00]/60 border border-[#C8860A]/20 rounded-full px-6 py-3">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-[#F5C842] text-lg">★</span>
            ))}
          </div>
          <div className="text-[#F5E6C8]">
            <span className="font-black">4.9</span>
            <span className="text-[#F5E6C8]/50 text-sm"> / 5.0</span>
          </div>
          <div className="text-[#F5E6C8]/40 text-sm">من 2,300+ تقييم</div>
        </div>
      </div>
    </section>
  );
}
