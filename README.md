# Thread Bangles - Premium Ecommerce Frontend

A high-end, production-ready React.js + Bootstrap 5 ecommerce frontend for a handmade jewelry brand.

## ✨ Features

- **Elegant UI/UX**: Premium jewelry shop aesthetic with a maroon, gold, and cream palette.
- **Responsive Design**: Fully mobile, tablet, and desktop friendly using Bootstrap 5.
- **Redux State Management**: 
  - Cart with localStorage persistence.
  - Wishlist management.
  - Authentication (User/Admin roles).
  - Theme toggle (Light/Dark mode).
- **Comprehensive Pages**:
  - Home with Hero, Categories, Featured, and New Arrivals.
  - Shop with advanced filtering, search, and sorting.
  - Product Details with gallery, size selection, and related items.
  - Cart management with coupon system.
  - Checkout flow with shipping and payment UI.
  - User Dashboard (Order history, profile).
  - Admin Dashboard (Analytics, inventory management UI).
- **Interactive Elements**:
  - Quick View modal.
  - WhatsApp floating chat.
  - Skeleton loaders and smooth animations.
  - Toast notifications.

## 🛠️ Tech Stack

- **React.js** (Vite)
- **Bootstrap 5** & Bootstrap Icons
- **Redux Toolkit** (State Management)
- **React Router DOM v6**
- **Axios** (Mock API ready)
- **React Toastify**

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Locally**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## 📁 Folder Structure

```
src/
├── assets/      # Static assets
├── components/  # Reusable UI components
├── data/        # Dummy JSON product data
├── hooks/       # Custom React hooks
├── layouts/     # Page layouts (Main, Admin, Auth)
├── pages/       # Individual page components
├── redux/       # Redux store and slices
├── services/    # API service layer (Axios)
├── styles/      # Global CSS and theme
└── utils/       # Helper functions
```

## 🔑 Admin Access
- **Email**: `admin@tb.com`
- **Password**: Any
- Logging in with this email redirects to the Admin Dashboard.

## 📝 Future Backend Integration
The project is built with an `api.js` service layer using Axios. To connect a real backend:
1. Update `VITE_API_URL` in `.env`.
2. Replace mock data calls in pages with service calls.
3. The auth interceptors are already configured to handle JWT tokens from localStorage.
