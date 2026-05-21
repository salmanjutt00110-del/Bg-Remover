# 🎯 BG Remover Pro

BG Remover Pro is a premium, production-grade background removal web application built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**. It uses the **remove.bg REST API** to detect edges and extract backgrounds with high precision.

## ✨ Features

- **Drag & Drop Upload:** Seamlessly drag and drop PNG, JPG, or WEBP images up to 25MB.
- **Clipboard Integration:** Instantly paste images from your clipboard using `Ctrl+V`.
- **Before/After Comparison:** Compare original and background-removed results with an interactive, touch-supported slider.
- **One-Click Actions:** Download high-quality transparent PNGs or copy the result directly to your clipboard.
- **Real-Time Status & Progress:** Premium loader with visual percentages and dynamic edge-detection messages.
- **Glassmorphism Design:** A beautiful dark luxury theme featuring backdrop-blurs, custom neon color systems, and animated ambient lighting.

---

## ⚡ Tech Stack

- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 + custom CSS variables
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Typography:** Kanit (headings) + DM Sans (body) via Google Fonts
- **API Integration:** remove.bg REST API

---

## 🚀 Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/salmanjutt00110-del/Bg-Remover.git
cd Bg-Remover
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
VITE_BG_API_KEY=your_remove_bg_api_key
```

### 4. Run the Development Server
```bash
npm run dev
```

### 5. Build for Production
```bash
npm run build
```

---

## 🔒 Security & Privacy

Your privacy is a priority. All image uploads are processed directly via the official `remove.bg` API, and images are never stored or logged on our servers.
