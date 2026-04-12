const levels = [
  {
    rank: 1,
    name: "سوّاح",
    nameEn: "Tourist",
    icon: "🎒",
    points: "0 - 500",
    color: "#8B7355",
    perks: ["الوصول للخريطة الأساسية", "مشاركة الصور", "5 نقاط لكل زيارة"],
    bgColor: "rgba(139,115,85,0.08)",
    borderColor: "rgba(139,115,85,0.25)",
  },
  {
    rank: 2,
    name: "رَحّال",
    nameEn: "Traveler",
    icon: "🧭",
    points: "500 - 2,000",
    color: "#C45C2A",
    perks: ["نقاط مضاعفة في عطل نهاية الأسبوع", "وصول لتخفيضات الشركاء", "شارة مميزة في الملف"],
    bgColor: "rgba(196,92,42,0.08)",
    borderColor: "rgba(196,92,42,0.3)",
  },
  {
    rank: 3,
    name: "مستكشف",
    nameEn: "Explorer",
    icon: "⭐",
    points: "2,000 - 5,000",
    color: "#E8A422",
    perks: ["وصول مبكر للمواقع الجديدة", "مكافآت شهرية حصرية", "15 نقطة لكل زيارة"],
    bgColor: "rgba(232,164,34,0.08)",
    borderColor: "rgba(232,164,34,0.3)",
    featured: false,
  },
  {
    rank: 4,
    name: "حارس التراث",
    nameEn: "Heritage Guardian",
    icon: "🏛️",
    points: "5,000 - 12,000",
    color: "#C8860A",
    perks: ["دعوات لفعاليات حصرية", "20% خصم دائم عند الشركاء", "رحلة مجانية كل ربع سنة"],
    bgColor: "rgba(200,134,10,0.1)",
    borderColor: "rgba(200,134,10,0.4)",
    featured: true,
  },
  {
    rank: 5,
    name: "سفير التراث",
    nameEn: "Heritage Ambassador",
    icon: "👑",
    points: "+12,000",
    color: "#F5C842",
    perks: ["ظهور في الصفحة الرئيسية للتطبيق", "شراكة رسمية مع رَحّال", "مكافآت نقدية شهرية"],
    bgColor: "rgba(245,200,66,0.08)",
    borderColor: "rgba(245,200,66,0.35)",
  },
];

export default function Levels() {
  return (
    <section id="levels" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pattern-bg pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="badge mb-4">🏆 نظام المستويات</div>
          <h2 className="text-4xl md:text-5xl font-black text-[#F5E6C8] mb-4">
            من{" "}
            <span style={{ color: "#8B7355" }}>سوّاح</span>
            {" "}إلى{" "}
            <span className="gradient-text">سفير التراث</span>
          </h2>
          <div className="section-divider" />
          <p className="text-[#F5E6C8]/55 text-lg max-w-xl mx-auto">
            كل زيارة تقرّبك خطوة من المستوى التالي. المستويات الأعلى تفتح مكافآت
            حصرية ومزايا لا تجدها في أي مكان آخر.
          </p>
        </div>

        {/* Levels grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {levels.map((level, i) => (
            <div
              key={i}
              className={`level-card relative ${level.featured ? "ring-2 ring-[#C8860A]/60" : ""}`}
              style={
                {
                  "--level-color": level.color,
                  background: `linear-gradient(135deg, ${level.bgColor}, rgba(13,7,0,0.9))`,
                  borderColor: level.borderColor,
                } as React.CSSProperties
              }
            >
              {level.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#C8860A] to-[#E8A422] text-[#0D0700] text-xs font-black px-3 py-0.5 rounded-full whitespace-nowrap">
                  الأكثر شعبية
                </div>
              )}

              {/* Icon & rank */}
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xl border"
                  style={{ borderColor: level.borderColor, background: level.bgColor }}
                >
                  {level.icon}
                </div>
                <span className="text-xs font-bold" style={{ color: level.color }}>
                  مستوى {level.rank}
                </span>
              </div>

              {/* Name */}
              <h3 className="text-lg font-black text-[#F5E6C8] mb-0.5">{level.name}</h3>
              <p className="text-xs text-[#F5E6C8]/35 mb-3">{level.nameEn}</p>

              {/* Points required */}
              <div
                className="text-xs font-bold px-2 py-1 rounded-full inline-block mb-4"
                style={{ background: level.bgColor, color: level.color, border: `1px solid ${level.borderColor}` }}
              >
                {level.points} نقطة
              </div>

              {/* Perks */}
              <ul className="flex flex-col gap-2">
                {level.perks.map((perk, j) => (
                  <li key={j} className="flex items-start gap-2 text-xs text-[#F5E6C8]/60">
                    <span style={{ color: level.color }} className="mt-0.5 flex-shrink-0">✓</span>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Progress visualization */}
        <div className="mt-12 bg-[#1A0E00]/60 border border-[#C8860A]/15 rounded-2xl p-6">
          <p className="text-center text-[#F5E6C8]/50 text-sm mb-4">مسار التقدم</p>
          <div className="flex items-center gap-0">
            {levels.map((level, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xl">{level.icon}</span>
                <div
                  className="w-full h-2 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${level.color}, ${level.color}88)` }}
                />
                <span className="text-xs hidden sm:block" style={{ color: level.color }}>
                  {level.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
