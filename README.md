# 🖨️ Aspirra Print — Print Delivery Mobile App

> A high-fidelity, interactive **mobile-first web application** built with **React + Vite**, simulating a full print-delivery ordering experience — from file upload to checkout.

Designed to match a Figma prototype at a **375 px viewport**, it renders inside a device mock-up frame on desktop browsers for a premium presentation. A companion **Java mock controller** (`PrintOrderController.java`) models the backend order-processing payload.

---

## ✨ Features at a Glance

| Feature | Details |
|---|---|
| 🏠 **Home Page** | Hero banner, service selection cards (Documents, Passport Photos, Photo Prints), and "Why Choose Us" section |
| 📁 **File Management** | Upload multiple files, switch between them in a carousel, remove files individually |
| 🎨 **Print Options** | B&W / Colour toggle, portrait / landscape orientation, binding type selector (Spiral, Staple, Loose, Hard) |
| 📅 **Delivery Scheduler** | Express "Now" delivery or scheduled future slot with date & time chip selectors |
| 🧾 **Order Summary** | Live price breakdown with printing charges, binding costs, discounts, and grand total |
| 💳 **Checkout Drawer** | Slide-up payment confirmation drawer with animated success state |
| 🔔 **Toast Notifications** | Floating promo toast for location changes, file events, and validation errors |
| 📍 **Location Selector** | Switch pickup / delivery city from the Navbar |

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary Green | `#1B6B5A` |
| Primary Dark | `#124C3F` |
| Primary Light | `#EBF4F2` |
| Accent Amber | `#F5A623` |
| Page Background | `#F3F7F6` |
| Typography | **Outfit** (Google Fonts) |

All styles use **vanilla CSS Modules** — no Tailwind, no CSS-in-JS.

---

## 📁 Project Structure

```
P/
├── java/
│   └── PrintOrderController.java   # Backend mock: payload parsing & price logic (Java)
│
├── src/
│   ├── assets/                     # Static SVG/image assets
│   │
│   ├── components/
│   │   ├── Navbar.jsx              # Location header bar with city selector modal
│   │   ├── Navbar.module.css
│   │   ├── HeroBanner.jsx          # Hero banner with hanging promotional sign cards
│   │   ├── HeroBanner.module.css
│   │   ├── ServiceCard.jsx         # Reusable service selection card (Document/Photo/Passport)
│   │   ├── ServiceCard.module.css
│   │   ├── WhyChooseUs.jsx         # Trust section with checklist & inline SVG copier
│   │   ├── WhyChooseUs.module.css
│   │   ├── PrintSetupHeader.jsx    # Sticky header with back navigation for setup page
│   │   ├── PrintSetupHeader.module.css
│   │   ├── FilePreview.jsx         # Multi-file carousel, copies stepper, file type badges
│   │   ├── FilePreview.module.css
│   │   ├── PrintOptions.jsx        # Color/orientation toggles, binding type grid
│   │   ├── PrintOptions.module.css
│   │   ├── DeliveryScheduler.jsx   # Now/Later tabs, date chips, time slot chips
│   │   ├── DeliveryScheduler.module.css
│   │   ├── AdditionalInstructions.jsx  # Special notes freetext textarea
│   │   ├── AdditionalInstructions.module.css
│   │   ├── OrderSummary.jsx        # Dynamic price breakdown card
│   │   ├── OrderSummary.module.css
│   │   └── IllustrationSvgs.jsx    # All inline SVG illustrations & icon components
│   │
│   ├── App.jsx                     # Root: page routing state, file management, checkout drawer
│   ├── App.css
│   ├── index.css                   # Global CSS reset, phone frame wrapper, keyframes
│   └── main.jsx                    # React DOM entry point
│
├── index.html                      # HTML shell (Outfit font preload)
├── vite.config.js                  # Vite build configuration
├── eslint.config.js                # ESLint rules
├── package.json                    # Scripts & dependencies
└── README.md
```

---

## ⚡ Pricing Calculation Logic

The [`OrderSummary`](src/components/OrderSummary.jsx) component reacts to option changes in real-time:

1. **Printing Charge** — `pages × copies × rate`  
   - B&W = ₹2 / page &nbsp;|&nbsp; Colour = ₹10 / page
2. **Binding Charge** — Spiral ₹120 · Staple ₹40 · Hard Cover ₹250 · Loose ₹0
3. **Subtotal** — `Printing Charge + Binding Charge`
4. **Delivery** — ₹10 base (shown as saved with Printa)
5. **Printa Discount** — 30% of printing charge + ₹17 promo when binding is active
6. **Total Saved** — Discount + ₹10 (delivery) + ₹5 (handling)
7. **Grand Total** — Net payable after all discounts

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **v18+** (or v16 minimum)
- [npm](https://www.npmjs.com/) **v8+**

---

### 1 · Install dependencies

```bash
cd "c:/Users/ADMIN/OneDrive/Desktop/P"
npm install
```

---

### 2 · Start the development server

```bash
npm run dev
```

Open the URL shown in the terminal — usually **http://localhost:5173/**

> The app is designed for a **375 px mobile viewport**. On desktop, it renders inside a phone frame wrapper automatically.

---

### 3 · Other useful scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start local dev server with HMR |
| `npm run build` | Compile production bundle → `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across all source files |

---

## ☕ Java Backend (Optional)

`java/PrintOrderController.java` is a standalone Spring Boot-style controller that models how a real backend would receive, validate, and price a print order payload.

### Compile & inspect (requires JDK 11+)

```bash
cd "c:/Users/ADMIN/OneDrive/Desktop/P/java"
javac PrintOrderController.java
```

No runtime is needed to validate it — successful compilation confirms the class is syntactically correct. Integrate it with a Spring Boot project to expose REST endpoints.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Vanilla CSS Modules |
| Icons | [Lucide React](https://lucide.dev/) |
| Font | Google Fonts — Outfit |
| Build tool | Vite |
| Linting | ESLint 10 + react-hooks plugin |
| Backend mock | Java (plain class, Spring Boot-ready) |

---

## 📸 App Pages

### Home
- **Navbar** — City selector, branding
- **HeroBanner** — Promotional feature highlights
- **ServiceCard ×3** — Documents · Passport Photos · Photo Prints
- **WhyChooseUs** — Trust indicators

### Print Setup
- **PrintSetupHeader** — Back navigation
- **FilePreview** — Upload, carousel, copy count
- **PrintOptions** — Print configuration panel
- **DeliveryScheduler** — Time slot picker
- **AdditionalInstructions** — Free-text special notes
- **OrderSummary** — Live price breakdown
- **Checkout CTA** → Slide-up confirmation drawer

---

## 📄 License

This project is for demonstration / prototyping purposes.
