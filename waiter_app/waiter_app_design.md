# Waiter Mobile App: Design & UI Layout

This document describes the user interface and interactions for the **Suvarn Waiter App**. The design is optimized for high-speed operation on Android and iOS devices.

---

## 🎨 Color Palette & Typography
- **Primary Color:** `#F97316` (Suvarn Orange) – For action buttons and status.
- **Secondary Color:** `#18181B` (Zinc Black) – For text and headers.
- **Background:** `#F8FAFC` (Ghost White) – For a clean, modern look.
- **Typography:** **Outfit** (Modern, bold sans-serif)

---

## 📱 Screen Breakdown

### 1. Table Selection Screen
The entry point for waiters to select which table they are serving.
- **Layout:** A 2-column grid of large, rounded cards.
- **Visual Cues:**
  - **Available:** Vibrant Orange card with white text.
  - **Occupied:** Soft white card with a subtle border and grey text.
- **Header:** Personalized greeting (e.g., *"Good Morning, Rahul"*) and a quick user profile icon.

### 2. Digital Menu Browser
A fast interface to find and add dishes to the cart.
- **Top:** Scrollable category bar (Starters, Main Course, Breads, etc.) for quick filtering.
- **Center:** Card-based menu list. Each item shows:
  - Dish Name (Bold)
  - Short Description (Small, grey)
  - Price (Highlight Orange)
  - **Fast-Add Button:** A single '+' button to add to cart instantly.
- **Bottom:** Persistent "View Cart" button showing total item count.

### 3. Cart & Order Summary
A final check before sending the order to the kitchen.
- **List:** Items with quantity adjusters (+/-).
- **Customization:** Small notes per item (e.g., *"Extra Spicy"*).
- **Footer:** A massive, high-contrast **"SEND TO KITCHEN"** button that initiates the real-time order to the KDS.

---

## 🍱 Touch-First Design
- **Large Targets:** Buttons are minimum 48x48px for easy thumb interaction.
- **Micro-Animations:** Subtle transitions when switching categories or adding items.
- **Real-Time Icons:** Indicator icons from **Lucide** for visual clarity.
