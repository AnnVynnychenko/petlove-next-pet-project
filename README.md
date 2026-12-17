# 🐾 PetLove — Pet Care Web Application

A pet adoption web application built with **Next.js (App Router)**, **React
19**, **Tailwind CSS**, **Zustand**, and form validation powered by React Hook
Form and Yup.

🚧 **Status:** _Under active development. Currently built and optimized using a
**mobile-first** approach; tablet and desktop breakpoints are in progress._

## Key Features & Architecture

- **Hybrid Rendering & Streaming:** Combines Server and Client Components with
  independent `Suspense` boundaries and custom skeleton loaders for zero layout
  shift.
- **Server Actions:** Handles backend data fetching and mutations cleanly on the
  server.
- **URL State Synchronization:** Multi-criteria filtering, sorting, and
  pagination synchronized with URL search parameters (`useSearchParams`).
- **Client State & Forms:** Global auth/favorites state managed with
  **Zustand**, paired with form validation using **React Hook Form** and
  **Yup**.

## 🔗 Project Links

- 🎨 **Figma Design:**
  [View Figma Layout](https://www.figma.com/file/puMNfZVg4YI8UZoJ1QiLLi/Petl%F0%9F%92%9Bve?type=design&node-id=55838-750&mode=design&t=Xg1IwIcKebTl5xGs-0)
- 🚀 **Live Demo:**
  [View on Vercel](https://petlove-next-pet-project-zhbm-roan.vercel.app/)

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/AnnVynnychenko/petlove-next-pet-project.git

# 2. Install dependencies
npm install

# 3. Create .env.local in the root directory and add:
# API_URL=https://petlove.b.goit.study/api

# 4. Run the development server
npm run dev
```
