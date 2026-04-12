const features = [
  {
    icon: "🗺️",
    title: "خريطة ذكية تفاعلية",
    description:
      "اكتشف النقاط التراثية القريبة منك في الوقت الحقيقي. من معالم أثرية إلى مطاعم تقدم أكلاً تقليدياً، كل شيء على بُعد نقرة.",
    color: "#C8860A",
  },
  {
    icon: "📸",
    title: "توثيق بالذكاء الاصطناعي",
    description:
      "صوّر ما تراه وتحقق من وجودك. الذكاء الاصطناعي يحلل صورك ويتأكد من أصالتها لضمان تجربة عادلة للجميع.",
    color: "#2A6B4A",
  },
  {
    icon: "🎮",
    title: "نظام نقاط ومستويات",
    description:
      "كل زيارة = نقاط. ارتقِ من 'سوّاح' حتى تصبح 'سفير التراث'. المنافسة مع الأصدقاء تزيد من متعة الاكتشاف.",
    color: "#C45C2A",
  },
  {
    icon: "🎁",
    title: "متجر المكافآت",
    description:
      "صرّف نقاطك على تخفيضات حقيقية، عشاء مجاني، أو رحلات من وكالات سياحية معتمدة. مكافآت تستحق الجهد.",
    color: "#C8860A",
  },
  {
    icon: "📱",
    title: "شبكة اجتماعية تراثية",
    description:
      "شارك صورك وفلوغاتك في واجهة مثل انستغرام. اربط حساباتك في يوتيوب وتيك توك واربح نقاطاً إضافية على المشاهدات.",
    color: "#2A6B4A",
  },
  {
    icon: "🏪",
    title: "دعم المحلات المحلية",
    description:
      "الحرفيون والمطاعم التقليدية يجدون زبائن جدد عبر التطبيق. الشراكة تعني ظهوراً أكبر ومبيعات أكثر.",
    color: "#C45C2A",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 pattern-bg pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="badge mb-4">✨ مميزات رَحّال</div>
          <h2 className="text-4xl md:text-5xl font-black text-[#F5E6C8] mb-4">
            أكثر من مجرد{" "}
            <span className="gradient-text">دليل سياحي</span>
          </h2>
          <div className="section-divider" />
          <p className="text-[#F5E6C8]/55 text-lg max-w-2xl mx-auto">
            رَحّال يجمع بين المتعة والفائدة الحقيقية. كل ميزة مصممة لتخلي تجربتك
            أعمق وأكثر تأثيراً على المجتمع المحلي.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="heritage-card rounded-2xl p-6 group"
              style={{ "--level-color": f.color } as React.CSSProperties}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform group-hover:scale-110"
                style={{ background: `${f.color}18`, border: `1px solid ${f.color}30` }}
              >
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-[#F5E6C8] mb-2">{f.title}</h3>
              <p className="text-[#F5E6C8]/55 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
