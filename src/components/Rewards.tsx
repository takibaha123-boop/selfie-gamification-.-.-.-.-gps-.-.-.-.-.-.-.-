const rewards = [
  {
    icon: "🍽️",
    title: "وجبة مجانية",
    subtitle: "عشاء لشخصين",
    points: "500 نقطة",
    partner: "مطاعم شركاء",
    color: "#C45C2A",
    bg: "rgba(196,92,42,0.08)",
  },
  {
    icon: "🏨",
    title: "خصم على الإقامة",
    subtitle: "30% عند الفنادق المعتمدة",
    points: "1,200 نقطة",
    partner: "فنادق شريكة",
    color: "#2A6B4A",
    bg: "rgba(42,107,74,0.08)",
    featured: true,
  },
  {
    icon: "🚌",
    title: "رحلة سياحية",
    subtitle: "يوم كامل للمناطق التراثية",
    points: "2,000 نقطة",
    partner: "وكالات سياحية",
    color: "#C8860A",
    bg: "rgba(200,134,10,0.1)",
  },
  {
    icon: "🎨",
    title: "ورشة حرف يدوية",
    subtitle: "تعلّم صنع التقليد",
    points: "800 نقطة",
    partner: "حرفيون محليون",
    color: "#E8A422",
    bg: "rgba(232,164,34,0.08)",
  },
  {
    icon: "☕",
    title: "مشروب تقليدي",
    subtitle: "قهوة أو شاي أو عصير",
    points: "150 نقطة",
    partner: "مقاهي شريكة",
    color: "#8B7355",
    bg: "rgba(139,115,85,0.08)",
  },
  {
    icon: "🛒",
    title: "منتجات تقليدية",
    subtitle: "خصم 20% في الحوانيت",
    points: "300 نقطة",
    partner: "حرفيون ومحلات",
    color: "#F5C842",
    bg: "rgba(245,200,66,0.08)",
  },
];

export default function Rewards() {
  return (
    <section id="rewards" className="py-24 relative overflow-hidden">
      {/* BG */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#C8860A]/4 rounded-full blur-3xl pointer-events-none -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="badge mb-4">🎁 متجر المكافآت</div>
          <h2 className="text-4xl md:text-5xl font-black text-[#F5E6C8] mb-4">
            نقاطك تساوي{" "}
            <span className="gradient-text">مكافآت حقيقية</span>
          </h2>
          <div className="section-divider" />
          <p className="text-[#F5E6C8]/55 text-lg max-w-xl mx-auto">
            مش بس نقاط على شاشة. كل نقطة تربحها من استكشافك تتحول لتجارب وامتيازات
            فعلية تستمتع بها في الحياة اليومية.
          </p>
        </div>

        {/* Rewards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((r, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 group ${
                r.featured
                  ? "ring-2 ring-[#2A6B4A]/50"
                  : ""
              }`}
              style={{ background: r.bg, borderColor: `${r.color}25` }}
            >
              {r.featured && (
                <div className="absolute -top-3 right-4 bg-[#2A6B4A] text-white text-xs font-bold px-3 py-0.5 rounded-full">
                  الأكثر طلباً
                </div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl border"
                  style={{ borderColor: `${r.color}30`, background: `${r.color}12` }}
                >
                  {r.icon}
                </div>
                <div
                  className="text-xs font-bold px-2 py-1 rounded-full"
                  style={{ background: `${r.color}20`, color: r.color, border: `1px solid ${r.color}30` }}
                >
                  {r.points}
                </div>
              </div>

              <h3 className="text-lg font-bold text-[#F5E6C8] mb-1">{r.title}</h3>
              <p className="text-[#F5E6C8]/55 text-sm mb-3">{r.subtitle}</p>
              <div className="flex items-center gap-1 text-xs" style={{ color: r.color }}>
                <span>🤝</span>
                <span>{r.partner}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-[#F5E6C8]/40 text-sm mb-4">+50 مكافأة أخرى في التطبيق</p>
          <a href="#download" className="btn-primary">
            <span>ابدأ تجميع النقاط</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
