const posts = [
  {
    user: "أميرة م.",
    avatar: "أ",
    location: "قصبة الجزائر",
    time: "منذ ساعتين",
    content: "ما كنتش نعرف بلي في هالكوشة هذا تاريخ بقرن كامل! رَحّال وصلني لهنا وربحت 50 نقطة 🏛️",
    points: "+50",
    likes: 124,
    comments: 18,
    image: "🏛️",
    platform: null,
  },
  {
    user: "كريم ب.",
    avatar: "ك",
    location: "غرداية",
    time: "منذ يوم",
    content: "فلوغ جديد على يوتيوب عن قصر تاغيت! 45K مشاهدة = نقاط كثيرة في رَحّال 🎬",
    points: "+380",
    likes: 289,
    comments: 43,
    image: "🏜️",
    platform: "youtube",
  },
  {
    user: "سلمى ك.",
    avatar: "س",
    location: "تيزي وزو",
    time: "منذ 3 أيام",
    content: "الزربية القبائلية هذه ما تتوجدش في أي كتالوغ على الأنترنت، قررت نوثّق وأعرّف بيها 🪡",
    points: "+65",
    likes: 315,
    comments: 67,
    image: "🪡",
    platform: "tiktok",
  },
];

export default function Social() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#2A6B4A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <div>
            <div className="badge mb-4">📱 المجتمع التراثي</div>
            <h2 className="text-4xl md:text-5xl font-black text-[#F5E6C8] mb-6">
              أنتم من تصنعون{" "}
              <span className="gradient-text">المحتوى</span>
            </h2>
            <p className="text-[#F5E6C8]/55 text-lg mb-8 leading-relaxed">
              رَحّال مش بس تطبيق—هو مجتمع يصنع المحتوى التراثي.
              شارك صورك، اكتب تجربتك، أو سوّي فلوغ واربط يوتيوب
              أو تيك توك تاعك لتجميع نقاط أكثر من المشاهدات.
            </p>

            <div className="flex flex-col gap-4 mb-8">
              {[
                { icon: "📸", text: "شارك صور زياراتك واحصل على نقاط التفاعل" },
                { icon: "🎬", text: "فلوغات يوتيوب وتيك توك = نقاط إضافية على المشاهدات" },
                { icon: "💬", text: "تعليق، لايك، أو ريبوست يزيد من نقاط الجميع" },
                { icon: "🤝", text: "تحدّ الأصدقاء وتنافسوا على المستوى الأعلى" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-[#F5E6C8]/65 text-sm leading-relaxed">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <div className="flex-1 bg-[#1A0E00]/60 border border-[#C8860A]/15 rounded-xl p-4 text-center">
                <div className="gradient-text text-3xl font-black">2.4M</div>
                <div className="text-[#F5E6C8]/40 text-xs mt-1">مشاهدة شهرية</div>
              </div>
              <div className="flex-1 bg-[#1A0E00]/60 border border-[#C8860A]/15 rounded-xl p-4 text-center">
                <div className="gradient-text text-3xl font-black">18K</div>
                <div className="text-[#F5E6C8]/40 text-xs mt-1">منشور تراثي</div>
              </div>
              <div className="flex-1 bg-[#1A0E00]/60 border border-[#C8860A]/15 rounded-xl p-4 text-center">
                <div className="gradient-text text-3xl font-black">95%</div>
                <div className="text-[#F5E6C8]/40 text-xs mt-1">محتوى أصلي</div>
              </div>
            </div>
          </div>

          {/* Posts feed */}
          <div className="flex flex-col gap-4">
            {posts.map((post, i) => (
              <div key={i} className="heritage-card rounded-2xl p-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C8860A] to-[#E8A422] flex items-center justify-center text-[#0D0700] font-black text-sm">
                      {post.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#F5E6C8]">{post.user}</div>
                      <div className="text-xs text-[#F5E6C8]/40 flex items-center gap-1">
                        <span>📍</span>
                        <span>{post.location}</span>
                        <span>·</span>
                        <span>{post.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {post.platform === "youtube" && (
                      <span className="text-xs bg-red-900/30 text-red-400 px-2 py-0.5 rounded-full">YouTube</span>
                    )}
                    {post.platform === "tiktok" && (
                      <span className="text-xs bg-[#2A6B4A]/30 text-[#3A8A5E] px-2 py-0.5 rounded-full">TikTok</span>
                    )}
                    <span className="text-sm font-black gradient-text">{post.points}</span>
                  </div>
                </div>

                {/* Content */}
                <p className="text-[#F5E6C8]/70 text-sm leading-relaxed mb-3">{post.content}</p>

                {/* Image placeholder */}
                <div className="h-24 bg-gradient-to-br from-[#1A2A1A] to-[#1A0E00] rounded-xl flex items-center justify-center text-4xl mb-3 border border-[#C8860A]/10">
                  {post.image}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 text-xs text-[#F5E6C8]/40">
                  <button className="flex items-center gap-1 hover:text-[#F5C842] transition-colors">
                    <span>❤️</span>
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1 hover:text-[#F5C842] transition-colors">
                    <span>💬</span>
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-1 hover:text-[#F5C842] transition-colors mr-auto">
                    <span>↗</span>
                    <span>شارك</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
