const steps = [
  {
    number: "01",
    icon: "📲",
    title: "حمّل التطبيق وسجّل",
    description:
      "أنشئ حسابك في ثوانٍ. أضف اهتماماتك (تاريخ، أكل، حرف يدوية) وخلّي رَحّال يعرف ما تحبه.",
    detail: "مجاني تماماً، بدون اشتراك",
  },
  {
    number: "02",
    icon: "🗺️",
    title: "افتح الخريطة واكتشف",
    description:
      "الخريطة الذكية تبيّن لك النقاط التراثية القريبة منك مع تفاصيلها ونقاطها. اختر وجهتك واتجه نحوها.",
    detail: "GPS دقيق + معلومات غنية",
  },
  {
    number: "03",
    icon: "📸",
    title: "توجّه للمكان وصوّر",
    description:
      "لما توصل، التطبيق يتأكد من موقعك الجغرافي ويطلب منك تصوير ما تراه. الذكاء الاصطناعي يحلل الصورة ويوثّق الزيارة.",
    detail: "تحقق ذكي بالـ AI",
  },
  {
    number: "04",
    icon: "🏆",
    title: "اربح النقاط وارتقِ",
    description:
      "كل زيارة موثّقة = نقاط تضاف لرصيدك فورياً. شارك تجربتك في الفيد الاجتماعي واربح نقاطاً إضافية من التفاعل.",
    detail: "نقاط فورية + مكافآت اجتماعية",
  },
  {
    number: "05",
    icon: "🎁",
    title: "صرّف نقاطك",
    description:
      "ادخل متجر المكافآت واستبدل نقاطك بتخفيضات حصرية، وجبات مجانية، أو رحلات سياحية من شركائنا.",
    detail: "مكافآت حقيقية لها قيمة",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8860A]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2A6B4A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="badge mb-4">⚡ بسيط وسهل</div>
          <h2 className="text-4xl md:text-5xl font-black text-[#F5E6C8] mb-4">
            كيف يشتغل{" "}
            <span className="gradient-text">رَحّال؟</span>
          </h2>
          <div className="section-divider" />
          <p className="text-[#F5E6C8]/55 text-lg max-w-xl mx-auto">
            5 خطوات بسيطة تحوّل أي رحلة عادية إلى مغامرة تراثية ممتعة ومُجزية.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute right-[2.75rem] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C8860A]/30 to-transparent hidden md:block" />

          <div className="flex flex-col gap-8">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-6 items-start group">
                {/* Step number */}
                <div className="flex-shrink-0 relative z-10">
                  <div className="step-number text-sm gold-glow group-hover:scale-110 transition-transform">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 heritage-card rounded-2xl p-5 md:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#C8860A]/12 border border-[#C8860A]/20 flex items-center justify-center text-2xl flex-shrink-0">
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-[#F5E6C8] mb-1">{step.title}</h3>
                      <p className="text-[#F5E6C8]/55 text-sm leading-relaxed mb-3">
                        {step.description}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs text-[#C8860A] font-semibold">
                        <span>✓</span>
                        <span>{step.detail}</span>
                      </span>
                    </div>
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
