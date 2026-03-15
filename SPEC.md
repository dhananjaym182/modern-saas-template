# wp-auto-blogger Landing Page Specification

## Project Overview
- **Project Name**: wp-auto-blogger Landing Page
- **Type**: Marketing/SaaS Landing Page
- **Core Functionality**: Conversion-focused landing page for AI-powered SEO content writer with WordPress auto-publish
- **Target Users**: Bloggers, affiliate marketers, agency owners, WordPress site owners

---

## UI/UX Specification

### Layout Structure
- **Page Sections** (in order):
  1. Hero Section
  2. Social Proof Bar
  3. Problem → Solution Section
  4. Core Features (3-column grid)
  5. How It Works (3 steps)
  6. Demo/Product Screenshot Section
  7. Pricing Section
  8. Testimonials
  9. FAQ Section
  10. Final CTA Section

- **Responsive Breakpoints**:
  - Mobile: < 640px (single column)
  - Tablet: 640px - 1024px (2 columns where applicable)
  - Desktop: > 1024px (full layout)

### Visual Design

#### Color Palette
- **Background Primary**: `#0a0a0f` (near black with blue tint)
- **Background Secondary**: `#12121a` (slightly lighter)
- **Background Tertiary**: `#1a1a24` (card backgrounds)
- **Accent Primary**: `#10b981` (emerald green - for CTAs and highlights)
- **Accent Secondary**: `#06b6d4` (cyan - for secondary accents)
- **Text Primary**: `#f8fafc` (near white)
- **Text Secondary**: `#94a3b8` (muted gray)
- **Text Muted**: `#64748b` (darker gray)
- **Border Color**: `#27272a` (subtle borders)
- **Gradient Accent**: `linear-gradient(135deg, #10b981 0%, #06b6d4 100%)`

#### Typography
- **Font Family**: `"Outfit"` (headings), `"Plus Jakarta Sans"` (body)
- **Headings**:
  - H1: 56px / 64px line-height / font-weight 700
  - H2: 40px / 48px line-height / font-weight 700
  - H3: 24px / 32px line-height / font-weight 600
- **Body**:
  - Large: 20px / 32px line-height / font-weight 400
  - Regular: 16px / 24px line-height / font-weight 400
  - Small: 14px / 20px line-height / font-weight 400

#### Spacing System
- Section padding: 96px vertical (desktop), 64px (mobile)
- Container max-width: 1280px
- Grid gap: 32px
- Card padding: 32px
- Component spacing: 16px, 24px, 32px

#### Visual Effects
- **Cards**: Subtle border with `border-color: #27272a`, background `#1a1a24`
- **Glow Effects**: Box shadow with emerald/cyan accent `0 0 60px rgba(16, 185, 129, 0.15)`
- **Glassmorphism**: Background blur on navigation `backdrop-blur-xl`
- **Animations**: Fade-in-up on scroll, hover scale on cards (1.02)

### Components

#### Navigation
- Fixed top, glassmorphism background
- Logo (left), Nav links (center), CTA button (right)
- Mobile: Hamburger menu

#### Hero Section
- Split layout: Text left (60%), Visual right (40%)
- Headline with gradient text accent on key words
- Two CTA buttons: Primary (emerald filled), Secondary (outline)
- Visual: CSS mockup showing AI writing interface + WordPress dashboard

#### Social Proof Bar
- Stats numbers (animated counters): "5,000+", "10M+", "99.9%"
- Subtitle: "Trusted by content creators worldwide"

#### Problem → Solution
- Two-column layout
- Problem: Red-tinted card with pain points
- Solution: Green-tinted card with benefits

#### Core Features Grid
- 3-column grid (2 on tablet, 1 on mobile)
- 6 feature cards with icons
- Icon: Lucide icons in emerald/cyan

#### How It Works
- 3 numbered steps with connecting line
- Each step: Number badge, icon, title, description

#### Demo Section
- Large screenshot/mockup area
- Tab interface to show different views (Dashboard, Editor, WordPress)

#### Pricing
- 3-tier cards (Starter, Pro, Agency)
- Toggle: Monthly/Annual with "Save 20%" badge
- Pro plan highlighted with "Most Popular" badge
- Feature checklist per plan

#### Testimonials
- 3 testimonial cards
- Avatar, name, role, company, quote, results metric

#### FAQ
- Accordion style (expand/collapse)
- 4 questions

#### Final CTA
- Full-width gradient background
- Bold headline, single CTA button

---

## Functionality Specification

### Core Features
1. **Smooth Scroll Navigation**: Click nav links to scroll to sections
2. **Pricing Toggle**: Switch between monthly/annual pricing
3. **FAQ Accordion**: Expand/collapse FAQ answers
4. **Scroll Animations**: Elements fade in on viewport entry
5. **Mobile Menu**: Hamburger toggle for mobile navigation
6. **Counter Animation**: Stats animate when visible

### User Interactions
- Hover states on all interactive elements
- Button click feedback
- Smooth scroll to sections
- Mobile menu open/close

### Animations (Framer Motion)
- **Page Load**: Staggered fade-in for hero elements
- **Scroll Reveal**: Sections animate in on viewport entry
- **Hover Effects**: Cards lift, buttons glow
- **Pricing Toggle**: Smooth price value transition
- **FAQ**: Accordion expand/collapse with height animation

---

## Acceptance Criteria

1. ✅ Page loads without errors
2. ✅ All 10 sections are present and in correct order
3. ✅ Responsive on mobile, tablet, desktop
4. ✅ Dark theme with emerald accent colors applied
5. ✅ Framer Motion animations work on scroll
6. ✅ Pricing toggle switches between monthly/annual
7. ✅ FAQ accordion expands/collapses
8. ✅ Mobile navigation works
9. ✅ All CTAs are clickable (anchor links to sections)
10. ✅ Typography uses Outfit + Plus Jakarta Sans fonts
11. ✅ No console errors on load
12. ✅ TypeScript compiles without errors
