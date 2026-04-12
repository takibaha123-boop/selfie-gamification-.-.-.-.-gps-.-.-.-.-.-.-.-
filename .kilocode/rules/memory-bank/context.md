# Active Context: رَحّال - Landing Page

## Current State

**Project Status**: ✅ Landing Page مكتملة وجاهزة

تم بناء Landing Page كاملة لتطبيق "رَحّال" - تطبيق سياحي تفاعلي (Gamification) لاستكشاف التراث المحلي. التصميم عربي RTL باللغة الدارجة الجزائرية، بألوان ذهبية وداكنة.

## Recently Completed

- [x] Base Next.js 16 setup with App Router
- [x] TypeScript configuration with strict mode
- [x] Tailwind CSS 4 integration
- [x] ESLint configuration
- [x] Memory bank documentation
- [x] Recipe system for common features
- [x] **Landing Page رَحّال كاملة** - بناء 9 أقسام + Navbar + Footer
- [x] تحديث layout.tsx: RTL، خطوط Cairo/Tajawal العربية، metadata عربي
- [x] تصميم globals.css: ألوان العلامة التجارية (ذهبي #C8860A)، animations، custom classes
- [x] إنشاء 9 مكونات: Navbar, Hero, Features, HowItWorks, Levels, Rewards, Social, Partners, Download, Footer
- [x] اجتياز typecheck و lint و production build بدون أخطاء

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/app/page.tsx` | الصفحة الرئيسية - يجمع كل المكونات | ✅ Ready |
| `src/app/layout.tsx` | RTL layout + خطوط عربية + metadata | ✅ Ready |
| `src/app/globals.css` | ألوان رَحّال + animations + custom classes | ✅ Ready |
| `src/components/Navbar.tsx` | Navbar ثابت مع scroll detection | ✅ Ready |
| `src/components/Hero.tsx` | Hero مع phone mockup تفاعلي | ✅ Ready |
| `src/components/Features.tsx` | 6 مميزات رئيسية | ✅ Ready |
| `src/components/HowItWorks.tsx` | 5 خطوات كيفية الاستخدام | ✅ Ready |
| `src/components/Levels.tsx` | 5 مستويات من سوّاح لسفير التراث | ✅ Ready |
| `src/components/Rewards.tsx` | متجر المكافآت (6 مكافآت) | ✅ Ready |
| `src/components/Social.tsx` | الشبكة الاجتماعية + feed مزيف | ✅ Ready |
| `src/components/Partners.tsx` | الشركاء + خطط الاشتراك + testimonials | ✅ Ready |
| `src/components/Download.tsx` | CTA تحميل التطبيق | ✅ Ready |
| `src/components/Footer.tsx` | Footer كامل | ✅ Ready |
| `.kilocode/` | AI context & recipes | ✅ Ready |

## Design System

- **Primary Color**: #C8860A (ذهبي)
- **Secondary**: #E8A422, #F5C842
- **Background**: #0D0700 (أسود داكن دافئ)
- **Text**: #F5E6C8 (كريمي)
- **Accent Green**: #2A6B4A (تراثي)
- **Accent Terracotta**: #C45C2A
- **Fonts**: Cairo (headings) + Tajawal (body)
- **Direction**: RTL

## Current Focus

Landing Page جاهزة ومنشورة. الخطوات التالية المحتملة:
1. إضافة صفحات داخلية (تسجيل، لوحة تحكم)
2. ربط قاعدة بيانات لإدارة المحتوى
3. إضافة نظام authentication للشركاء

## Quick Start Guide

### To add a new page:

Create a file at `src/app/[route]/page.tsx`:
```tsx
export default function NewPage() {
  return <div>New page content</div>;
}
```

### To add components:

Create `src/components/` directory and add components:
```tsx
// src/components/ui/Button.tsx
export function Button({ children }: { children: React.ReactNode }) {
  return <button className="px-4 py-2 bg-blue-600 text-white rounded">{children}</button>;
}
```

### To add a database:

Follow `.kilocode/recipes/add-database.md`

### To add API routes:

Create `src/app/api/[route]/route.ts`:
```tsx
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello" });
}
```

## Available Recipes

| Recipe | File | Use Case |
|--------|------|----------|
| Add Database | `.kilocode/recipes/add-database.md` | Data persistence with Drizzle + SQLite |

## Pending Improvements

- [ ] Add more recipes (auth, email, etc.)
- [ ] Add example components
- [ ] Add testing setup recipe

## Session History

| Date | Changes |
|------|---------|
| Initial | Template created with base setup |
