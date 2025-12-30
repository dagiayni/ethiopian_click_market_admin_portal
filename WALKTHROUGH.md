# Ethiopian Click Market Admin Portal - Walkthrough

Welcome to the admin portal for Ethiopian Click Market. This dashboard is designed with a modern, luxury aesthetic, focusing on clarity, premium feel, and ease of use.

## Core Features Implemented

### 1. Design System & Theming
- **Colors**: Strictly uses the requested palette (#111111, #2F2F2F, #F6F6F6, #FFCB74).
- **Theming**: Full support for Dark (default) and Light modes with smooth transitions.
- **Glassmorphism**: Subtle glass effects on navigation bars and cards for a premium look.

### 2. Page Loader
- A custom, luxury animation triggers on initial load, featuring a shopping bag svg and a minimalist progress indicator.

### 3. Navigation
- **Sidebar**: Mobile-first responsive sidebar. Transitions transition from a fixed sidebar on desktop to a toggleable hamburger menu on mobile.
- **Top Navbar**: Sticky header with search, notifications, and an elegant theme toggle.

### 4. Client Management → Inbox
- **Interface**: A two-pane layout for managing communications.
- **Features**: List of messages with unread indicators, detailed message view, and a support-style reply interface.

### 5. Product Management → Product CRUD
- **Table Layout**: High-density table showing product images, categories, prices, and status.
- **Slide-in Panel**: Uses a right-hand slide-in panel for adding or editing products to keep the user in context.
- **Status Badges**: Luxury styled badges for Active, Draft, and Archived states.

### 6. Product Management → Video Management
- **Video Grid**: Optimized cards showing video thumbnails, linked products, and performance stats (likes/views).
- **Upload Flow**: A dedicated modal for uploading reels and linking them to specific products.

## Technical Architecture

- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS 4 with custom design tokens in `globals.css`.
- **Animations**: Framer Motion for all transitions and interactions.
- **Icons**: Lucide-React for consistent, high-quality iconography.
- **State Management**: React `useState` for UI states (modals, tabs, search) and `next-themes` for system-wide mode switching.

## Getting Started

1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. View the app at `http://localhost:3000`

---
*Created by Antigravity*
