# HerMind & BodyBuild

A luxury wellness & lifestyle web application for aspirational women — combining emotional wellness, marriage support counselling, luxury lingerie retail, and premium perfumes.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your actual API keys

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Third-Party Integrations

### Paystack (Payment Gateway)
1. Create an account at [paystack.com](https://paystack.com)
2. Get your **Public Key** from Dashboard → Settings → API Keys
3. Add to `.env.local`:
   ```
   VITE_PAYSTACK_PUBLIC_KEY=pk_live_xxxxxxxx
   ```

### Calendly (Appointment Scheduling)
1. Create an account at [calendly.com](https://calendly.com)
2. Create event types for each service (counselling, spa, coaching)
3. Update the `calendlyUrl` in `src/data/content.ts` for each service
4. The embed widget loads automatically on the Appointments page

### JivoChat (Live Chat)
1. Create an account at [jivosite.com](https://jivosite.com)
2. Go to Settings → Channels → Web widget
3. Copy your **Widget ID** (alphanumeric code in the script URL)
4. Add to `.env.local`:
   ```
   VITE_JIVOCHAT_ID=your_widget_id
   ```
   Or add the script directly in `index.html` (the comment is already there)

---

## Project Structure

```
src/
├── components/
│   ├── layout/         # Header, Footer
│   ├── landing/        # Hero, About, Services, Testimonials, CTA, Contact
│   ├── shop/           # ProductCard, CartDrawer
│   ├── appointments/   # CalendlyWidget
│   ├── membership/     # MembershipPlans
│   └── content/        # ContentCard
├── context/
│   ├── CartContext.tsx  # Shopping cart state
│   └── AuthContext.tsx  # User authentication state
├── data/
│   ├── products.ts      # Lingerie & perfume product catalog
│   ├── testimonials.ts  # Customer testimonials
│   └── content.ts       # Content library items, membership plans, services
├── pages/
│   ├── Home.tsx         # Landing page
│   ├── Shop.tsx         # E-commerce page
│   ├── Appointments.tsx # Booking page
│   ├── Membership.tsx   # Membership plans page
│   ├── ContentLibrary.tsx # Digital content hub
│   └── Dashboard.tsx    # User dashboard + auth
├── types/index.ts       # TypeScript type definitions
├── utils/paystack.ts    # Paystack helpers
└── App.tsx              # Router + providers
```

## Design System

| Token | Value | Usage |
|---|---|---|
| `plum-700` | `#5C1A3A` | Primary brand colour |
| `gold-400` | `#C9A84C` | Gold accent |
| `cream`    | `#FBF8F3` | Background |
| `charcoal` | `#1A1A2E` | Dark text |
| Font Serif | Playfair Display | Headings |
| Font Sans  | Inter | Body text |

## Build for Production

```bash
npm run build
```

Output goes to `dist/`. Deploy to Vercel, Netlify, or any static host.
