const partnerTypes = [
  {
    icon: "🍽️",
    title: "مطاعم تقليدية",
    description: "ابرزوا في الخريطة التراثية وجذبوا زبائن جدد يبحثون عن الأصالة.",
    benefit: "زيادة الزبائن بـ 40%",
    color: "#C45C2A",
  },
  {
    icon: "🏛️",
    title: "مواقع أثرية",
    description: "وثّقوا تراثكم رقمياً وشجّعوا الشباب على الزيارة الفعلية.",
    benefit: "زيادة الزيارات بـ 60%",
    color: "#C8860A",
  },
  {
    icon: "🧵",
    title: "حرفيون ومحلات",
    description: "وصلوا للجيل الجديد من المهتمين بالحرف اليدوية والمنتجات التقليدية.",
    benefit: "مبيعات أكثر + تسويق مجاني",
    color: "#2A6B4A",
  },
  {
    icon: "✈️",
    title: "وكالات سياحية",
    description: "قدّموا عروضكم كمكافآت في التطبيق وانتشروا بين عشرات الآلاف من المستخدمين.",
    benefit: "حجوزات مضاعفة",
    color: "#E8A422",
  },
];

const testimonials = [
  {
    name: "حاج بلقاسم",
    role: "مطعم الأكلة التقليدية",
    city: "الجزائر",
    text: "من وقت ما اشتركنا في رَحّال، الزبائن زادوا بـ 35%. الشباب يجيوا خصيصاً باش يوثّقوا وجبتهم في التطبيق.",
    rating: 5,
  },
  {
    name: "السيدة نعيمة",
    role: "حرفية زرابي تقليدية",
    city: "بجاية",
    text: "كنت نبيع فقط للتوارث. الآن عندي طلبيات من كل الوطن بسبب التطبيق. رَحّال غيّر حياتي.",
    rating: 5,
  },
  {
    name: "كريم وكالة الأطلس",
    role: "وكالة سياحية",
    city: "بسكرة",
    text: "المسابقات الموسمية اللي ترعاها الشركات الكبرى جابت لنا عملاء جدد ما كنا نقدروش نوصل ليهم بوحدنا.",
    rating: 5,
  },
];

export default function Partners() {
  return (
    <section id="partners" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pattern-bg pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C8860A]/4 rounded-full blur-3xl pointer-events-none translate-x-1/3" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="badge mb-4">🤝 الشركاء</div>
          <h2 className="text-4xl md:text-5xl font-black text-[#F5E6C8] mb-4">
            انضم لشبكة{" "}
            <span className="gradient-text">الشركاء المعتمدين</span>
          </h2>
          <div className="section-divider" />
          <p className="text-[#F5E6C8]/55 text-lg max-w-xl mx-auto">
            كل شريك في رَحّال يستفيد من شبكة واسعة من السياح المهتمين فعلاً
            بالتراث والأصالة. التسويق هنا يصل للجمهور الصح.
          </p>
        </div>

        {/* Partner types */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {partnerTypes.map((p, i) => (
            <div key={i} className="heritage-card rounded-2xl p-5 text-center group">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 transition-transform group-hover:scale-110"
                style={{ background: `${p.color}15`, border: `1px solid ${p.color}25` }}
              >
                {p.icon}
              </div>
              <h3 className="font-bold text-[#F5E6C8] mb-2">{p.title}</h3>
              <p className="text-[#F5E6C8]/50 text-xs leading-relaxed mb-3">{p.description}</p>
              <div
                className="text-xs font-bold px-3 py-1 rounded-full inline-block"
                style={{ background: `${p.color}18`, color: p.color, border: `1px solid ${p.color}30` }}
              >
                {p.benefit}
              </div>
            </div>
          ))}
        </div>

        {/* Revenue model highlight */}
        <div className="bg-gradient-to-r from-[#1A0E00]/80 via-[#C8860A]/8 to-[#1A0E00]/80 border border-[#C8860A]/20 rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-black text-[#F5E6C8] mb-2">نموذج الشراكة شفاف وواضح</h3>
            <p className="text-[#F5E6C8]/50 text-sm">اشتراك شهري بسيط يعطيك ظهوراً دائماً أمام المستخدمين النشطين</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                plan: "أساسي",
                price: "2,900",
                currency: "دج/شهر",
                features: ["ظهور في الخريطة", "صفحة ملف شخصي", "إحصاءات أساسية"],
                color: "#8B7355",
              },
              {
                plan: "مميز",
                price: "7,500",
                currency: "دج/شهر",
                features: ["ظهور أولوي في الخريطة", "عروض في متجر المكافآت", "إحصاءات متقدمة", "شارة شريك معتمد"],
                color: "#C8860A",
                featured: true,
              },
              {
                plan: "راعٍ",
                price: "تواصل معنا",
                currency: "",
                features: ["رعاية مسابقات موسمية", "ظهور في الحملات الإعلانية", "شراكة استراتيجية كاملة"],
                color: "#E8A422",
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`rounded-xl p-5 text-center ${plan.featured ? "ring-2 ring-[#C8860A]/50" : ""}`}
                style={{
                  background: `${plan.color}08`,
                  border: `1px solid ${plan.color}25`,
                }}
              >
                {plan.featured && (
                  <div className="text-xs font-bold text-[#C8860A] mb-2">⭐ الأكثر اختياراً</div>
                )}
                <h4 className="font-black text-[#F5E6C8] text-lg mb-1">{plan.plan}</h4>
                <div className="gradient-text text-2xl font-black mb-1">{plan.price}</div>
                <div className="text-[#F5E6C8]/40 text-xs mb-4">{plan.currency}</div>
                <ul className="flex flex-col gap-2">
                  {plan.features.map((f, j) => (
                    <li key={j} className="text-xs text-[#F5E6C8]/60 flex items-center gap-2 justify-center">
                      <span style={{ color: plan.color }}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-center text-xl font-bold text-[#F5E6C8] mb-8">
            ماذا يقول شركاؤنا؟
          </h3>
          <div className="grid sm:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="heritage-card rounded-2xl p-5">
                <div className="flex gap-1 mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} className="text-[#F5C842] text-sm">★</span>
                  ))}
                </div>
                <p className="text-[#F5E6C8]/65 text-sm leading-relaxed mb-4 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C8860A]/30 to-[#E8A422]/30 border border-[#C8860A]/30 flex items-center justify-center text-sm">
                    👤
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#F5E6C8]">{t.name}</div>
                    <div className="text-xs text-[#F5E6C8]/40">{t.role} · {t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
