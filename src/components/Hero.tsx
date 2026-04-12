const STARS = [
  { top: "5%",  left: "12%",  opacity: 0.4, duration: 3.2, delay: 0.0 },
  { top: "10%", left: "45%",  opacity: 0.6, duration: 2.5, delay: 0.8 },
  { top: "15%", left: "78%",  opacity: 0.3, duration: 4.0, delay: 1.5 },
  { top: "22%", left: "30%",  opacity: 0.5, duration: 2.8, delay: 0.3 },
  { top: "28%", left: "62%",  opacity: 0.7, duration: 3.5, delay: 1.1 },
  { top: "35%", left: "88%",  opacity: 0.3, duration: 2.2, delay: 2.0 },
  { top: "40%", left: "5%",   opacity: 0.5, duration: 3.8, delay: 0.6 },
  { top: "48%", left: "95%",  opacity: 0.4, duration: 2.9, delay: 1.7 },
  { top: "55%", left: "20%",  opacity: 0.6, duration: 3.1, delay: 0.2 },
  { top: "60%", left: "55%",  opacity: 0.3, duration: 4.2, delay: 2.4 },
  { top: "67%", left: "75%",  opacity: 0.5, duration: 2.7, delay: 0.9 },
  { top: "72%", left: "38%",  opacity: 0.4, duration: 3.4, delay: 1.3 },
  { top: "80%", left: "90%",  opacity: 0.6, duration: 2.3, delay: 0.5 },
  { top: "85%", left: "15%",  opacity: 0.3, duration: 3.9, delay: 1.8 },
  { top: "90%", left: "68%",  opacity: 0.5, duration: 2.6, delay: 2.2 },
  { top: "8%",  left: "92%",  opacity: 0.4, duration: 3.3, delay: 0.7 },
  { top: "33%", left: "50%",  opacity: 0.6, duration: 2.4, delay: 1.4 },
  { top: "52%", left: "83%",  opacity: 0.3, duration: 4.1, delay: 0.1 },
  { top: "76%", left: "42%",  opacity: 0.5, duration: 3.6, delay: 2.6 },
  { top: "95%", left: "25%",  opacity: 0.4, duration: 2.9, delay: 1.0 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pattern-bg">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large glowing circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-radial from-[#C8860A]/8 to-transparent" />
        {/* Geometric ornament top right */}
        <div className="absolute top-20 left-10 w-32 h-32 border border-[#C8860A]/15 rounded-full" />
        <div className="absolute top-24 left-14 w-24 h-24 border border-[#E8A422]/10 rounded-full" />
        {/* Decorative bottom left */}
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-[#C8860A]/10 rounded-full" />
        <div className="absolute bottom-24 right-14 w-36 h-36 border border-[#F5C842]/08 rounded-full" />
        {/* Stars - fixed positions for SSR purity */}
        {STARS.map((star, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#F5C842] rounded-full"
            style={{
              top: star.top,
              left: star.left,
              opacity: star.opacity,
              animation: `twinkle ${star.duration}s ease-in-out infinite`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="text-center lg:text-right">
            {/* Badge */}
            <div className="inline-block badge mb-6">
              🏛️ اكتشف التراث الحقيقي
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              <span className="gradient-text">العب</span>،{" "}
              <span className="text-[#F5E6C8]">اكتشف</span>،
              <br />
              <span className="text-[#F5E6C8]">وكن </span>
              <span className="gradient-text">سفير التراث</span>
            </h1>

            {/* Subheadline */}
            <p className="text-[#F5E6C8]/65 text-lg md:text-xl mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              رَحّال يحوّل زيارتك للمعالم التراثية إلى مغامرة حقيقية.
              تصور، تحقق، اربح نقاط، وانضم لمجتمع يحافظ على هويتنا.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-end mb-10">
              {[
                { value: "500+", label: "موقع تراثي" },
                { value: "10K+", label: "مستخدم نشط" },
                { value: "200+", label: "شريك معتمد" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-3xl font-black gradient-text">{s.value}</div>
                  <div className="text-[#F5E6C8]/50 text-sm">{s.label}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-end">
              <a href="#download" className="btn-primary text-base">
                <span>⬇</span>
                <span>حمّل رَحّال مجاناً</span>
              </a>
              <a href="#how-it-works" className="btn-outline text-base">
                <span>كيف يعمل؟</span>
                <span>←</span>
              </a>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative float-anim">
              {/* Glow behind phone */}
              <div className="absolute inset-0 bg-gradient-radial from-[#C8860A]/30 to-transparent blur-3xl scale-110" />

              {/* Phone frame */}
              <div className="relative w-72 h-[580px] bg-gradient-to-b from-[#1A0E00] to-[#0D0700] rounded-[3rem] border-2 border-[#C8860A]/40 gold-glow overflow-hidden">
                {/* Status bar */}
                <div className="h-8 bg-[#C8860A]/10 flex items-center justify-between px-6 text-xs text-[#F5C842]/60">
                  <span>9:41</span>
                  <span>●●●</span>
                </div>

                {/* App header */}
                <div className="px-5 py-3 flex items-center justify-between border-b border-[#C8860A]/15">
                  <span className="text-xl font-black gradient-text">رَحّال</span>
                  <div className="flex gap-2 items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C8860A] to-[#E8A422] flex items-center justify-center text-[#0D0700] font-black text-xs">
                      ر
                    </div>
                  </div>
                </div>

                {/* Map area */}
                <div className="relative h-48 bg-gradient-to-br from-[#1A2A1A] to-[#0D1A0D] overflow-hidden">
                  {/* Grid lines simulating map */}
                  <div className="absolute inset-0 opacity-20">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="absolute w-full h-px bg-[#2A6B4A]/40" style={{ top: `${i * 14}%` }} />
                    ))}
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="absolute h-full w-px bg-[#2A6B4A]/40" style={{ left: `${i * 20}%` }} />
                    ))}
                  </div>
                  {/* Location pins */}
                  <div className="absolute top-8 right-16 flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C8860A] to-[#E8A422] flex items-center justify-center text-sm pulse-glow">📍</div>
                    <div className="text-[10px] text-[#F5C842] font-bold mt-1 bg-[#0D0700]/80 px-1 rounded">+50 نقطة</div>
                  </div>
                  <div className="absolute top-16 left-10 flex flex-col items-center">
                    <div className="w-7 h-7 rounded-full bg-[#2A6B4A] flex items-center justify-center text-xs">🏛️</div>
                    <div className="text-[10px] text-[#3A8A5E] font-bold mt-1 bg-[#0D0700]/80 px-1 rounded">+35 نقطة</div>
                  </div>
                  <div className="absolute bottom-8 right-8 flex flex-col items-center">
                    <div className="w-7 h-7 rounded-full bg-[#C45C2A] flex items-center justify-center text-xs">🍽️</div>
                    <div className="text-[10px] text-[#E8844A] font-bold mt-1 bg-[#0D0700]/80 px-1 rounded">+25 نقطة</div>
                  </div>
                  {/* User location */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 rounded-full bg-blue-400 border-2 border-white" />
                    <div className="absolute inset-0 w-8 h-8 -translate-x-1 -translate-y-1 rounded-full bg-blue-400/20 animate-ping" />
                  </div>
                </div>

                {/* Bottom info */}
                <div className="px-5 py-4">
                  <div className="text-sm text-[#F5E6C8]/60 mb-2">أقرب موقع تراثي</div>
                  <div className="heritage-card rounded-xl p-3 mb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-[#F5E6C8]">قصبة الجزائر</div>
                        <div className="text-xs text-[#F5E6C8]/50">منطقة تراث عالمي يونسكو</div>
                      </div>
                      <div className="text-right">
                        <div className="gradient-text font-black text-lg">+50</div>
                        <div className="text-xs text-[#C8860A]">نقطة</div>
                      </div>
                    </div>
                  </div>
                  {/* XP bar */}
                  <div className="flex items-center gap-2 mt-3">
                    <div className="text-xs text-[#F5C842] font-bold whitespace-nowrap">مستوى 3</div>
                    <div className="flex-1 h-2 bg-[#1A0E00] rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-gradient-to-r from-[#C8860A] to-[#F5C842] rounded-full" />
                    </div>
                    <div className="text-xs text-[#F5E6C8]/40">750/1000</div>
                  </div>
                </div>
              </div>

              {/* Badge floating */}
              <div className="absolute -top-3 -left-4 bg-gradient-to-br from-[#C8860A] to-[#E8A422] text-[#0D0700] font-black text-xs px-3 py-1 rounded-full shadow-lg">
                مجاني 100%
              </div>
              <div className="absolute -bottom-2 -right-4 bg-[#1A0E00] border border-[#C8860A]/40 text-[#F5C842] text-xs px-3 py-1 rounded-full">
                🏆 سفير التراث
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-[#F5E6C8]/40 text-xs">اسكرول للأسفل</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#C8860A] to-transparent" />
        </div>
      </div>
    </section>
  );
}
