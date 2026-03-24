# ⚡ LearnFlow — Course Platform

A fully responsive React course platform with payment flow, video lessons, and exams.

## 🚀 Quick Start

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
```

## 🎨 Design Colors

| Token       | Hex       |
|-------------|-----------|
| Cyan        | `#00F7FF` |
| Light Cyan  | `#B0FFFA` |
| Pink        | `#FF0087` |
| Light Pink  | `#FF7DB0` |
| White       | `#ffffff` |

## 📁 Project Structure

```
src/
├── App.jsx               # Root with page routing
├── theme.js              # Design tokens (colors, gradients, radius, shadow)
├── index.js              # React entry point
├── components/
│   ├── Navbar.jsx        # Sticky navigation bar
│   ├── Notification.jsx  # Toast notification
│   └── CourseCard.jsx    # Course card + reusable Btn component
├── data/
│   └── courses.js        # All 6 courses, lessons & exam data
└── pages/
    ├── Home.jsx          # Hero, search, category filter, course grid
    ├── CourseDetail.jsx  # Full course info + YouTube preview
    ├── Learn.jsx         # Video player, lesson sidebar, exam
    ├── Cart.jsx          # Shopping cart
    ├── Checkout.jsx      # 3-step payment flow
    └── MyCourses.jsx     # Purchased courses library
```

## ✨ Features

- **Search & Filter** — search by title, category, or instructor; filter by category pill
- **Course Cards** — rating, students, duration, level, price, free/locked badge
- **YouTube Integration** — embedded video player per course & lesson
- **3-Step Checkout** — contact info → card payment → confirm order
- **Exams** — 5-question multiple choice with instant feedback & certificate unlock
- **My Courses** — library of purchased courses with progress bar
- **Notifications** — animated toast messages
- **Responsive** — works on mobile, tablet, and desktop

## 🛠 Tech Stack

- React 18
- CSS-in-JS (inline styles + CSS variables via index.html)
- Google Fonts: Syne + Orbitron
- YouTube iFrame API
