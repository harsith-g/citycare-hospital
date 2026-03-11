# 🏥 CityCare Multispeciality Hospital Website

**"Advanced Care For A Healthier Tomorrow"**

A premium, fully responsive hospital website built with React + Vite + Tailwind CSS + Framer Motion.

---

## 🚀 Quick Start

```bash
# 1. Navigate to the project folder
cd citycare-hospital

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open: **http://localhost:5173**

---

## 📦 Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 + Vite | Frontend framework + build tool |
| Tailwind CSS v3 | Utility-first CSS styling |
| Framer Motion | Smooth animations |
| Lucide React | Icon library |
| Google Fonts | Playfair Display + DM Sans |

---

## 📁 Folder Structure

```
citycare-hospital/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky nav with mobile menu
│   │   ├── Hero.jsx            # Hero with stats & CTAs
│   │   ├── About.jsx           # Hospital history, mission, vision
│   │   ├── Departments.jsx     # 8 specialty departments
│   │   ├── Doctors.jsx         # 6 doctor cards
│   │   ├── Services.jsx        # Healthcare services grid
│   │   ├── Appointment.jsx     # Full booking form
│   │   ├── Facilities.jsx      # Hospital infrastructure
│   │   ├── Testimonials.jsx    # 3 patient reviews
│   │   ├── Blog.jsx            # 3 health articles
│   │   ├── Contact.jsx         # Map + contact form
│   │   ├── Footer.jsx          # Full footer with links
│   │   ├── FloatingCall.jsx    # 📞 Fixed call button (bottom-left)
│   │   └── Chatbot.jsx         # 💬 AI chatbot (bottom-right)
│   ├── data/
│   │   └── data.js             # All content data
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## ✨ Features

### Floating Elements
- **📞 Call Button** (bottom-left) — Green pulsing button, calls +91-8000000000
- **💬 Chatbot** (bottom-right) — Rule-based bot with quick replies

### Chatbot Keywords
The chatbot responds to these keywords automatically:
- `doctor`, `available` → Doctor availability info
- `appointment`, `book` → Appointment booking guidance
- `tablet`, `medicine` → Medication advice
- `hospital` → Hospital overview
- `emergency` → Emergency contact
- `timing` → OPD timings
- `departments` → List of departments
- `fees` → Consultation fees
- `address` → Hospital location

### Website Sections
1. **Hero** — Animated hero with stats
2. **About** — History, mission, vision, NABH accreditation
3. **Departments** — 8 specialty cards
4. **Doctors** — 6 doctor profiles with Book Appointment
5. **Services** — 7 healthcare services
6. **Appointments** — Full booking form with validation
7. **Facilities** — Infrastructure details
8. **Testimonials** — 3 patient reviews
9. **Health Blog** — 3 medical articles
10. **Contact** — Map + contact form + info
11. **Footer** — Links + social media + "Created by Harsith"

---

## 🎨 Design System

- **Primary Color**: Blue (#1a6fe8)
- **Accent Color**: Teal (#14b8a6)
- **Display Font**: Playfair Display (serif)
- **Body Font**: DM Sans (sans-serif)
- **Style**: Glassmorphism cards, gradient text, smooth animations

---

## 🏗️ Build for Production

```bash
npm run build
npm run preview
```

---

*Created by Harsith | CityCare Multispeciality Hospital © 2025*
