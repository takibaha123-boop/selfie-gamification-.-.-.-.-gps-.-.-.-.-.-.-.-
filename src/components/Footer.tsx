export default function Footer() {
  return (
    <footer className="relative border-t border-[#C8860A]/15 pt-16 pb-8">
      <div className="absolute inset-0 pattern-bg pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C8860A] to-[#E8A422] flex items-center justify-center text-[#0D0700] font-black text-lg">
                ر
              </div>
              <span className="text-2xl font-black gradient-text">رَحّال</span>
            </div>
            <p className="text-[#F5E6C8]/45 text-sm leading-relaxed max-w-xs mb-6">
              تطبيق يحوّل استكشاف التراث إلى مغامرة ممتعة ومُجزية. نربط السياح
              بالمحلات المحلية ونروّج للتراث الحقيقي بطريقة عصرية.
            </p>
            <div className="flex gap-3">
              {["📘", "📸", "▶️", "🎵"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-[#1A0E00] border border-[#C8860A]/20 flex items-center justify-center text-sm hover:border-[#C8860A]/50 hover:bg-[#C8860A]/10 transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-[#F5E6C8] mb-4 text-sm">التطبيق</h4>
            <ul className="flex flex-col gap-2.5">
              {[
                "كيف يعمل؟",
                "المستويات والمكافآت",
                "المجتمع التراثي",
                "تحميل التطبيق",
                "الأسئلة الشائعة",
              ].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[#F5E6C8]/45 text-sm hover:text-[#F5C842] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#F5E6C8] mb-4 text-sm">الشركاء</h4>
            <ul className="flex flex-col gap-2.5">
              {[
                "انضم كشريك",
                "خطط الاشتراك",
                "رعاية الفعاليات",
                "تواصل معنا",
                "مركز المساعدة",
              ].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[#F5E6C8]/45 text-sm hover:text-[#F5C842] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#C8860A]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#F5E6C8]/30 text-xs">
            © 2025 رَحّال. جميع الحقوق محفوظة. صنع بـ ❤️ في الجزائر.
          </p>
          <div className="flex gap-4 text-xs text-[#F5E6C8]/30">
            <a href="#" className="hover:text-[#F5C842] transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-[#F5C842] transition-colors">شروط الاستخدام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
