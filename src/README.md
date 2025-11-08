# 🎭 Eventium - Premium Events & Exhibitions Platform

<div align="center">

![Eventium Logo](https://img.shields.io/badge/Eventium-Events%20Platform-1a4d2e?style=for-the-badge&logo=calendar&logoColor=d4af37)

**A comprehensive, multilingual platform for discovering and managing world-class events, exhibitions, and conferences.**

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-Animations-FF0080?style=flat-square)](https://motion.dev/)

[🚀 Live Demo](#) • [📖 Documentation](#features) • [💬 Support](#support)

</div>

---

## ✨ Features

### 🌐 **Multilingual Support**
- **Primary**: English
- **Secondary**: Arabic with full RTL support
- **Expandable**: Chinese, Russian, Hindi, French (infrastructure ready)
- **Smart Font Switching**: Poppins for English, Cairo for Arabic
- **RTL/LTR Auto-Detection**: Seamless bidirectional text support

### 🎯 **Core Functionality**

#### For Visitors
- 🔍 **Smart Search**: Advanced filtering by category, location, date, and keywords
- 📅 **Calendar Integration**: One-click Google Calendar sync
- 🎫 **Event Registration**: Streamlined signup with OTP verification (mock)
- 🔖 **Bookmarking**: Save favorite events for later
- 📱 **QR Code Scanner**: Scan booth codes to earn loyalty points
- 🤝 **Meeting Scheduler**: Book meetings with exhibitors, visitors, or organizers
- 🏆 **Loyalty Program**: Earn points, win prizes
- 💳 **Subscription Management**: Multiple plan tiers with secure payment

#### For Event Organizers
- ➕ **Event Creation**: Comprehensive event management dashboard
- 📊 **Real-time Analytics**: Track attendee engagement and booth visits
- 📈 **QR Scan Tracking**: Monitor hourly/daily booth activity
- 👥 **Attendee Management**: View and manage registrations
- 📧 **Meeting Coordination**: Facilitate networking opportunities
- 📄 **Detailed Reports**: Generate comprehensive event insights

### 💰 **Subscription Plans**

| Plan | Price | Events | Contacts | Features |
|------|-------|--------|----------|----------|
| **Free** | $0 | 1 | 5 | Basic access |
| **3 Months** | $29 | 15 | 100 | QR scanning, analytics, meetings |
| **Annual** | $99 | 50 | 500 | All features + priority support |
| **Lifetime** | $299 | ∞ | ∞ | Unlimited everything |

**Add-ons**: Purchase additional contact packages (100/$10, 250/$20, 500/$35)

### 📋 **Event Categories**
- 🏭 Industrial
- 🌾 Agricultural
- 🍔 Food & Beverage
- 🏛️ Government
- 💼 Employment
- 🎓 Educational
- 🛒 Commercial
- 💻 Technical
- 🏢 Real Estate

### 🤖 **AI-Powered Chatbot**
- 24/7 intelligent assistance
- Context-aware responses
- Quick action suggestions
- Multilingual support
- Event discovery help

---

## 🎨 Design System

### Color Palette
```css
/* Primary - Dark Green */
--eventium-primary: #1a4d2e
--eventium-primary-light: #2d6a4f
--eventium-primary-dark: #0f2818

/* Accent - Gold */
--eventium-accent: #d4af37
--eventium-accent-light: #f4d03f
--eventium-accent-dark: #b8941e
```

### Typography
- **English**: Poppins (300, 400, 500, 600, 700)
- **Arabic**: Cairo (300, 400, 500, 600, 700)
- **Auto-switching** based on language selection

### Design Style
- **Flat Design** with subtle shadows
- **Smooth animations** using Motion (Framer Motion)
- **Responsive** design for all devices
- **Accessible** with WCAG compliance

---

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4.0** - Utility-first styling
- **Motion** - Advanced animations
- **shadcn/ui** - Component library
- **Lucide React** - Icon system
- **Sonner** - Toast notifications

### Features Implemented
- ✅ QR Code Scanner with visual feedback
- ✅ Meeting Request System (Visitor ↔ Exhibitor ↔ Organizer)
- ✅ Payment Gateway UI (Stripe-ready)
- ✅ Loyalty Points System
- ✅ Real-time Analytics Dashboard
- ✅ RTL/LTR Language Support
- ✅ Image Protection (CSS-based)
- ✅ Watermark Overlay System

### Ready for Integration
- 🔄 **Supabase**: Database, Auth, Storage, Real-time
- 🔄 **Stripe**: Payment processing
- 🔄 **Twilio**: SMS OTP verification
- 🔄 **SendGrid**: Email notifications
- 🔄 **AWS S3/Cloudinary**: Image optimization & watermarking
- 🔄 **Google Calendar API**: Event synchronization

---

## 📂 Project Structure

```
eventium/
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── HomePage.tsx           # Landing page with hero carousel
│   ├── EventsPage.tsx         # Events listing with filters
│   ├── EventDetails.tsx       # Individual event details
│   ├── VisitorDashboard.tsx   # Visitor management panel
│   ├── AdminDashboard.tsx     # Organizer management panel
│   ├── AboutPage.tsx          # Company information
│   ├── Navbar.tsx             # Navigation bar
│   ├── ChatBot.tsx            # AI assistant
│   ├── QRScanner.tsx          # QR code scanning system
│   ├── MeetingRequest.tsx     # Meeting scheduler
│   └── PaymentDialog.tsx      # Payment processing UI
├── lib/
│   ├── i18n.ts               # Internationalization system
│   └── mockData.ts           # Sample data & types
├── styles/
│   └── globals.css           # Global styles & RTL support
├── App.tsx                   # Main application
└── README.md                 # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern web browser

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/eventium.git

# Navigate to project directory
cd eventium

# Install dependencies
npm install

# Start development server
npm run dev
```

### Quick Tour
1. **Homepage**: Browse featured events and categories
2. **Events Page**: Filter and search events
3. **Login**: Click login to access visitor features (mock authentication)
4. **Dashboard**: Manage subscriptions, scan QR codes, request meetings
5. **Organizers**: Access admin dashboard for event management
6. **Chatbot**: Click the floating button for AI assistance

---

## 🌍 Internationalization

### Current Languages
- 🇬🇧 **English** (Primary)
- 🇸🇦 **Arabic** (Full RTL support)

### Adding New Languages
1. Open `/lib/i18n.ts`
2. Add translations to the `translations` object
3. Update the `Language` type
4. Add font import in `globals.css` if needed

```typescript
// Example: Adding French
export type Language = 'en' | 'ar' | 'zh' | 'ru' | 'hi' | 'fr';

translations.fr = {
  home: 'Accueil',
  events: 'Événements',
  // ... add all keys
};
```

---

## 🔐 Security Features

### Image Protection
```css
/* CSS-based protection */
img {
  user-select: none;
  -webkit-user-drag: none;
  pointer-events: none;
}
```

### Watermark System
```html
<!-- Add .watermarked class to any image container -->
<div class="watermarked">
  <img src="event-photo.jpg" alt="Event" />
</div>
```

### Payment Security
- SSL/TLS encryption (required in production)
- PCI DSS compliant payment forms
- No card data stored on frontend
- Tokenization ready for Stripe

---

## 📊 Analytics & Reports

### Visitor Metrics
- Event attendance duration
- Booths visited count
- Engagement level scoring
- Demographic data
- Satisfaction ratings

### Exhibitor Reports
- QR scan analytics (hourly/daily/total)
- Visitor interaction tracking
- Lead generation statistics
- ROI calculations

### Meeting Analytics
- Request volume
- Confirmation rates
- Meeting room utilization
- Popular time slots

---

## 🎯 Roadmap

### Phase 1 (Current - MVP)
- [x] Core UI components
- [x] Event discovery system
- [x] Basic visitor dashboard
- [x] Admin event management
- [x] QR scanner system
- [x] Meeting request system
- [x] Payment UI
- [x] Multilingual support
- [x] AI chatbot

### Phase 2 (Backend Integration)
- [ ] Supabase database setup
- [ ] Real authentication (OTP via Twilio)
- [ ] Payment processing (Stripe)
- [ ] Email notifications (SendGrid)
- [ ] Image upload & optimization
- [ ] Automatic watermarking
- [ ] Real-time QR scanning
- [ ] Meeting calendar sync

### Phase 3 (Advanced Features)
- [ ] Mobile apps (React Native)
- [ ] Push notifications
- [ ] Live chat (exhibitor ↔ visitor)
- [ ] Virtual events support
- [ ] Video testimonials
- [ ] Affiliate tracking system
- [ ] Advanced AI recommendations
- [ ] Social media integration

### Phase 4 (Scale & Optimize)
- [ ] Performance optimization
- [ ] CDN integration
- [ ] Multi-region deployment
- [ ] Advanced analytics ML
- [ ] White-label solution
- [ ] API for third-parties

---

## 🧪 Testing

### Manual Testing Checklist
- [x] Language switching (EN/AR)
- [x] RTL layout correctness
- [x] Event filtering and search
- [x] Event registration flow
- [x] QR code scanning simulation
- [x] Meeting request workflow
- [x] Payment form validation
- [x] Plan selection and upgrade
- [x] Chatbot interactions
- [x] Mobile responsiveness

### Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🐛 Known Limitations

1. **Authentication**: Currently mock - requires Supabase integration
2. **Payment**: UI only - needs Stripe backend
3. **QR Scanner**: Simulated - needs camera access implementation
4. **Image Protection**: CSS-based - not foolproof
5. **Watermarks**: Client-side overlay - requires server-side processing
6. **Analytics**: Frontend calculations - needs real backend tracking

---

## 📝 Environment Variables

```env
# Required for Production
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
VITE_TWILIO_ACCOUNT_SID=your_twilio_sid
VITE_SENDGRID_API_KEY=your_sendgrid_key
VITE_AWS_S3_BUCKET=your_s3_bucket
```

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- Use TypeScript for type safety
- Follow React hooks best practices
- Use Tailwind utility classes
- Write descriptive component names
- Add comments for complex logic

---

## 📄 License

Copyright © 2025 Eventium. All rights reserved.

This project is proprietary software. Unauthorized copying, modification, distribution, or use of this software, via any medium, is strictly prohibited without explicit permission.

For licensing inquiries, contact: licensing@eventium.com

---

## 📞 Support

### Documentation
- [API Documentation](#)
- [Component Library](#)
- [Deployment Guide](#)

### Contact
- 📧 **Email**: info@eventium.com
- 📱 **Phone**: +1 234 567 890
- 🌐 **Website**: https://eventium.com
- 📍 **Location**: Dubai, UAE

### Social Media
- [LinkedIn](#)
- [Twitter](#)
- [Instagram](#)
- [Facebook](#)

---

## 🙏 Acknowledgments

### Built With
- [React](https://reactjs.org/) - The UI library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [shadcn/ui](https://ui.shadcn.com/) - Component library
- [Motion](https://motion.dev/) - Animation library
- [Lucide](https://lucide.dev/) - Icon system
- [Unsplash](https://unsplash.com/) - Stock photos

### Inspiration
Modern event platforms like Eventbrite, Hopin, and regional solutions.

---

<div align="center">

**Made with ❤️ by the Eventium Team**

⭐ Star us on GitHub — it helps!

[Back to Top](#-eventium---premium-events--exhibitions-platform)

</div>
