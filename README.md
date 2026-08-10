# Sakthi Dental Clinic — Website

A modern, responsive dental clinic website built with **Next.js 14**, **Tailwind CSS**, and **Lucide React** icons.

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### 3. Build for production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
sakthi-dental/
├── app/
│   ├── layout.jsx          # Root layout (Navbar + Footer)
│   ├── page.jsx            # Home page
│   ├── globals.css         # Global styles
│   ├── not-found.jsx       # 404 page
│   ├── about/
│   │   └── page.jsx        # About Us page
│   ├── treatments/
│   │   └── page.jsx        # Treatments page (16 treatments)
│   ├── faqs/
│   │   └── page.jsx        # FAQs page (14 FAQs, accordion)
│   ├── contact/
│   │   └── page.jsx        # Contact page with form
│   └── privacy-policy/
│       └── page.jsx        # Privacy Policy page
├── components/
│   ├── Navbar.jsx          # Responsive sticky navbar
│   └── Footer.jsx          # Full footer with links
├── tailwind.config.js
├── next.config.js
├── jsconfig.json
└── package.json
```

## 📄 Pages

| Page | Route |
|------|-------|
| Home | `/` |
| About Us | `/about` |
| Treatments | `/treatments` |
| FAQs | `/faqs` |
| Contact | `/contact` |
| Privacy Policy | `/privacy-policy` |

## 🎨 Design Tokens

- **Primary**: Blue (`#3366ff`)  
- **Accent**: Purple (`#8b5cf6`)  
- **Display font**: Playfair Display (Google Fonts)  
- **Body font**: Inter (Google Fonts)  

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router, JSX)
- **Styling**: Tailwind CSS v3
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display + Inter)

## 🖼️ Images

Replace placeholder content with real images from the provided Google Drive link:
```
https://drive.google.com/drive/folders/1sMk4l1MPxmJzOMFR7-9WT7KIlhOvRb9K
```

Place images in `/public/` and use them with Next.js `<Image />` component.

## ✅ Features

- Fully responsive (mobile-first)
- Sticky navbar with active state
- Mobile hamburger menu
- Hero section with animated blobs
- Assurance banner
- Why Choose Us cards
- Treatments grid (Home + Full page)
- Testimonials section
- Amenities section
- Doctor team profiles (About page)
- Career timeline (About page)
- FAQ accordion (client component)
- Contact form with validation
- Privacy policy page
- 404 page
- SEO metadata
