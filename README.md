# 🥛 London Milk Point - E-Commerce Website

A modern, responsive dairy e-commerce website built with React, TypeScript, and Vite. Features WhatsApp integration for seamless order placement and real-time customer communication.

![London Milk Point](https://img.shields.io/badge/Status-Live-success)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-blue)
![Vite](https://img.shields.io/badge/Vite-6.0.3-purple)

## 🌟 Live Demo

🔗 **[View Live Website](#)** _(Add your Vercel URL here)_

---

## 📸 Screenshots

### Home Page
Beautiful hero section with farm imagery and product showcase

### Shopping Cart
Real-time cart management with product images

### Checkout
Seamless WhatsApp integration for order placement

---

## ✨ Features

### Customer Features
- 🛒 **Shopping Cart** - Add/remove products with quantity management
- 📱 **WhatsApp Integration** - Direct order placement via WhatsApp
- 💳 **UPI Payment** - QR code for instant payments
- 📦 **Order Tracking** - WhatsApp-based order status updates
- 🎨 **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- 🎁 **Discount System** - Multiple discount tiers (15%, 20%, 30%)
- 📍 **Location Sharing** - Auto-detect delivery address
- ✨ **Smooth Animations** - Modern UI with engaging animations

### Business Features
- 📨 **Instant Notifications** - Receive orders directly on WhatsApp
- 👥 **Customer Details** - Name, phone, address in every order
- 💰 **Payment Confirmation** - Built-in payment verification
- 📊 **Order Summary** - Detailed breakdown of each order
- 🔄 **Easy Updates** - Simple product and price management

---

## 🛠️ Tech Stack

### Frontend (Client-Side)
- **Framework:** React 18.3.1
- **Language:** TypeScript 5.6.2
- **Build Tool:** Vite 6.0.3
- **Styling:** Tailwind CSS (CDN)
- **Icons:** Lucide React
- **State Management:** React Hooks (useState, useMemo, useCallback)
- **Routing:** Single Page Application (SPA)

### Backend (Serverless)
- **Order Processing:** WhatsApp Business API (via wa.me links)
- **Payment:** UPI QR Code (No payment gateway needed)
- **Hosting:** Vercel (Edge Network)
- **Storage:** Browser LocalStorage (Cart persistence)

### Architecture
- **Type:** JAMstack (JavaScript, APIs, Markup)
- **Deployment:** Static Site Generation (SSG)
- **CDN:** Global Edge Network via Vercel
- **API Integration:** WhatsApp Web API

> **Note:** This is a serverless architecture - no traditional backend server required! Orders are processed via WhatsApp, making it simple, cost-effective, and reliable.


---

## 📦 Products

1. **Milk** (పాలు) - Half Liter: ₹50 | Liter: ₹100
2. **Curd** (పెరుగు) - Half Liter: ₹40 | Liter: ₹80
3. **Ghee** (నెయ్యి) - 250g: ₹60 | Half Kg: ₹160 | Kg: ₹320
4. **Paneer** (పన్నీర్) - 250g: ₹90 | Half Kg: ₹180 | Kg: ₹360
5. **Kova** (కోవా) - 250g: ₹75 | Half Kg: ₹150 | Kg: ₹300

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Santollamanikanta/client.git
cd client
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

---

## 📁 Project Structure

```
client/
├── components/
│   ├── About.tsx           # About section
│   ├── Cart.tsx            # Shopping cart
│   ├── Checkout.tsx        # Checkout page
│   ├── Contact.tsx         # Contact form
│   ├── DiscountBanner.tsx  # Discount promotions
│   ├── Footer.tsx          # Footer component
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section
│   ├── ProductCard.tsx     # Product display
│   ├── ProductList.tsx     # Product grid
│   └── TrackOrder.tsx      # Order tracking
├── public/
│   ├── milk.png            # Product images
│   ├── curd.png
│   ├── ghee.png
│   ├── paneer.png
│   ├── kova.png
│   ├── hero-bg.png         # Hero background
│   ├── qr-code.png         # UPI QR code
│   └── products-poster.png # Products poster
├── App.tsx                 # Main app component
├── constants.ts            # Product data & config
├── types.ts                # TypeScript types
├── assets.ts               # Asset imports
└── index.html              # HTML template
```

---

## 🎨 Customization

### Update Products
Edit `constants.ts`:
```typescript
export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Your Product',
    teluguName: 'తెలుగు పేరు',
    description: 'Product description',
    imageUrl: '/your-image.png',
    variants: [
      { size: 'Size', price: 100 }
    ]
  }
];
```

### Update Contact Info
Edit `constants.ts`:
```typescript
export const BUSINESS_PHONE = '+91 YOUR_NUMBER';
export const UPI_ID = 'your-upi@bank';
```

### Update QR Code
Replace `public/qr-code.png` with your UPI QR code image.

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login**
```bash
vercel login
```

3. **Deploy**
```bash
vercel --prod
```

Your site will be live at: `https://your-project.vercel.app`

### Custom Domain
- Buy domain from GoDaddy, Namecheap, etc.
- Add domain in Vercel dashboard
- Update DNS records as instructed

---

## 💡 How It Works

1. **Customer browses products** on the website
2. **Adds items to cart** with desired quantities
3. **Proceeds to checkout** and fills delivery details
4. **Scans UPI QR code** to make payment
5. **Confirms payment** and clicks "Place Order"
6. **WhatsApp opens** with pre-filled order message
7. **Customer sends** the message to business WhatsApp
8. **Business receives** complete order details instantly

---

## 🎯 Key Highlights

- ✅ **Zero Backend** - No server or database needed
- ✅ **Free Hosting** - Deploy on Vercel for free
- ✅ **WhatsApp Native** - Uses familiar platform
- ✅ **Mobile First** - Optimized for mobile users
- ✅ **Fast Loading** - Built with Vite for speed
- ✅ **Easy Maintenance** - Simple codebase
- ✅ **Scalable** - Can add more features easily

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Developer

**Santolla Manikanta**

- GitHub: [@Santollamanikanta](https://github.com/Santollamanikanta)
- Portfolio: [Your Portfolio URL]
- LinkedIn: [Your LinkedIn]

---

## 🙏 Acknowledgments

- Built with assistance from Google AI Studio
- Icons by [Lucide](https://lucide.dev)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Deployed on [Vercel](https://vercel.com)

---

## 📞 Support

For support, email your-email@example.com or create an issue in this repository.

---

**⭐ If you like this project, please give it a star on GitHub!**

---

Made with ❤️ by Santolla Manikanta
