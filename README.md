# Melotonics – Electronic Components Selling Platform

Melotonics is a modern **electronic components e-commerce platform** designed to simplify the process of discovering, purchasing, and managing electronic components such as sensors, ICs, microcontrollers, and development boards.

The platform provides a seamless digital experience for users to explore products, place orders, submit reviews, and manage returns, while administrators can efficiently manage inventory, orders, notifications, and analytics through a dedicated admin portal.

The system is built using a **modern full-stack architecture with Next.js, Supabase, Prisma, and BetterAuth**, ensuring scalability, security, and real-time interactivity.

---

# Table of Contents

* Project Overview
* Features
* Tech Stack
* System Architecture
* Project Structure
* Installation
* Environment Variables
* Database Setup
* Running the Project
* Deployment
* Future Enhancements
* License

---

# Project Overview

Melotonics aims to provide an integrated platform for purchasing electronic components online. The platform supports both **customer-facing features** and an **admin management system**.

Users can browse products, manage orders, submit ratings and feedback, while administrators manage the platform operations including inventory, notifications, and analytics.

The application is implemented as a **Progressive Web App (PWA)** enabling installation on mobile devices and supporting push notifications and offline capabilities.

---

# Features

## User Features

### Authentication

* User registration and login
* Secure authentication using **BetterAuth**
* Profile management
* Session handling

### Product Browsing

* Product search
* Category browsing
* Product details page
* Related product suggestions
* Sorting and filtering

### Shopping Cart

* Add products to cart
* Update product quantities
* Remove items
* Persistent cart state

### Checkout System

* Address management
* Order summary
* Payment selection
* Order confirmation

### Order Management

* Order history
* Order tracking
* Download invoices
* Cancel orders

### Return System

* Request product returns
* Provide return reason
* Track return request status

### Product Reviews and Ratings

* 1–5 star rating system
* Verified purchase reviews
* Product review comments
* Average rating display

### Feedback System

* Submit platform feedback
* Rate platform experience
* Feedback management

### Notification System

* In-app notifications
* Push notifications
* Order updates
* Promotional alerts

### Progressive Web App (PWA)

* Installable mobile web application
* Offline support
* Push notifications
* Background updates

---

## Admin Features

### Admin Dashboard

* Platform statistics
* Sales analytics
* Order insights
* Product performance metrics

### Product Management

* Add new products
* Edit product information
* Delete products
* Manage product images
* Control inventory levels

### Category Management

* Create categories
* Update categories
* Delete categories

### Order Management

* View all orders
* Update order status
* Manage order processing
* Handle returns and cancellations

### Return and Cancellation Management

* Approve or reject return requests
* Approve or reject cancellation requests
* Process refunds

### User Management

* View registered users
* Monitor user activity
* Manage user roles

### Notification Management

* Send broadcast notifications
* Send targeted notifications
* Promotional announcements
* System alerts

### Review Moderation

* View product reviews
* Remove inappropriate reviews
* Monitor rating trends

---

# Tech Stack

## Frontend

* Next.js 15 (App Router)
* TypeScript
* Tailwind CSS
* shadcn/ui component library
* Zustand (state management)
* Zod (validation)

## Backend

* Next.js API Routes
* Prisma ORM
* Supabase PostgreSQL
* BetterAuth authentication

## Realtime & Notifications

* Supabase Realtime
* Web Push API
* Service Workers

## Progressive Web App

* Web App Manifest
* Service Worker
* Offline fallback support

## Deployment

* Vercel hosting
* Supabase database hosting

---

# System Architecture

The platform follows a modern **full-stack architecture**:

Client Application
↓
Next.js Frontend (React + TypeScript)
↓
API Routes (Server Functions)
↓
Prisma ORM
↓
Supabase PostgreSQL Database

Realtime updates and push notifications are handled using:

* Supabase Realtime
* Web Push API
* Service Workers

---

# Project Structure

```
src
 ├ app
 │ ├ (admin-auth)
 │ ├ (admin-portal)
 │ ├ (public-shop)
 │ ├ (user-auth)
 │ ├ (user-portal)
 │ ├ api
 │ ├ offline
 │ └ layout.tsx
 │
 ├ actions
 │ ├ category.ts
 │ ├ product.ts
 │ ├ cart.ts
 │ ├ address.ts
 │ ├ order.ts
 │ ├ review.ts
 │ ├ feedback.ts
 │ ├ notification.ts
 │ └ admin.ts
 │
 ├ components
 │ ├ ui
 │ ├ product
 │ ├ cart
 │ ├ admin
 │ └ notifications
 │
 ├ lib
 │ ├ prisma
 │ ├ auth
 │ ├ push
 │ ├ notifications
 │ └ utils
 │
 ├ store
 │ ├ user-store
 │ ├ cart-store
 │ └ notification-store
 │
 ├ prisma
 │ └ schema.prisma
 │
 └ public
   ├ icons
   └ images
```

---

# Installation

Clone the repository:

```
git clone https://github.com/your-username/melotonics.git
cd melotonics
```

Install dependencies:

```
npm install
```

---

# Environment Variables

Create a `.env` file:

```
DATABASE_URL=
BETTER_AUTH_SECRET=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
VAPID_PUBLIC_KEY=
VAPID_PRIVATE_KEY=
VAPID_EMAIL=
```

---

# Database Setup

Run Prisma migration:

```
npx prisma migrate dev
```

Generate Prisma client:

```
npx prisma generate
```

---

# Running the Project

Start the development server:

```
npm run dev
```

Open the application at:

```
http://localhost:3000
```

---

# Deployment

The project is designed for **Vercel deployment**.

Steps:

1. Push repository to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

Database is hosted on **Supabase PostgreSQL**.

---

# Future Enhancements

Possible future improvements include:

* AI powered product recommendations
* Advanced analytics dashboard
* Inventory forecasting
* Coupon and discount system
* Wishlist feature
* Shipment tracking integration
* Multi-vendor marketplace support

---

# License

This project is developed as a **BCA final year project** for educational purposes.
