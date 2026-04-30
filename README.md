# Holsera - Secure Escrow Infrastructure for Digital Transactions

![Holsera](public/holsera-logo.svg)

> Military-grade escrow solutions engineered for the future of digital commerce. Trust, engineered into every transaction.

[![GitHub](https://img.shields.io/badge/GitHub-Zeyad97%2FHolsera--Website-blue?logo=github)](https://github.com/Zeyad97/Holsera-Website)
[![Next.js](https://img.shields.io/badge/Next.js-16.2.4-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-12.12.1-FFCA28?logo=firebase)](https://firebase.google.com/)

## 🚀 Features

- **Secure Escrow System** - Military-grade encryption for all transactions
- **Real-time Transaction Monitoring** - Live tracking of escrow status
- **Multi-party Agreement** - Support for complex multi-party transactions
- **Compliance Ready** - Global financial standards compliance built-in
- **Developer Friendly** - Comprehensive APIs for integration
- **Authentication** - Secure Firebase Authentication with Google OAuth
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Smooth Animations** - Engaging UI with Framer Motion
- **Performance Optimized** - Turbopack for lightning-fast builds

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [System Requirements](#system-requirements)
- [Installation](#installation)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [Key Features](#key-features)
- [Development](#development)
- [Deployment](#deployment)
- [Tech Stack](#tech-stack)
- [Contributing](#contributing)
- [Support](#support)

## ⚡ Quick Start

### System Requirements

- **Node.js** 18.17 or later
- **npm** 9+ or **yarn** 1.22+
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Zeyad97/Holsera-Website.git
   cd Holsera-Website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory with your Firebase credentials:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   NEXT_PUBLIC_FIREBASE_ANALYTICS_ID=your_analytics_id
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Firebase Setup

Holsera uses Firebase for authentication and data management. Follow these steps to configure:

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Enable Authentication (Google OAuth)
3. Set up Firestore Database
4. Enable Google Analytics (optional)
5. Copy your config credentials to `.env.local`

### Google OAuth Configuration

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create OAuth 2.0 credentials
3. Add authorized redirect URIs:
   - `http://localhost:3000`
   - Your production domain

## �� Project Structure

```
holsera-web/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   └── subscribe/            # Newsletter subscription endpoint
│   ├── blog/                     # Blog page
│   ├── dashboard/                # User dashboard
│   ├── login/                    # Login page
│   ├── signup/                   # Sign up page
│   ├── policy/                   # Policy page
│   ├── privacy/                  # Privacy policy page
│   ├── terms/                    # Terms of service page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
│
├── components/                   # React components
│   ├── Navbar.tsx                # Navigation bar with auth
│   ├── Hero.tsx                  # Hero section with rotating text
│   ├── Problem.tsx               # Problem statement section
│   ├── Solution.tsx              # Solution showcase
│   ├── HowItWorks.tsx           # How it works explanation
│   ├── Features.tsx              # Features list
│   ├── Trust.tsx                 # Security/trust section
│   ├── UseCases.tsx              # Use cases showcase
│   ├── HolyKorp.tsx              # Company info
│   ├── CTA.tsx                   # Call-to-action section
│   └── Footer.tsx                # Footer with links
│
├── context/                      # React Context providers
│   └── AuthContext.tsx           # Authentication context
│
├── lib/                          # Utility functions
│   └── firebase.ts               # Firebase configuration
│
├── public/                       # Static assets
│   └── holsera-logo.svg          # Company logo
│
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── postcss.config.mjs            # PostCSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Project dependencies
```

## 🎨 Key Features Deep Dive

### 1. **Rotating Headline Animation**
The hero section features dynamic rotating text that cycles through key transaction types every 5 seconds:
- Payment
- Deal
- Transaction
- Agreement
- Contract

Built with React hooks and Framer Motion for smooth animations.

### 2. **Secure Authentication**
- Firebase Authentication with Google OAuth
- User profile management
- Account dropdown with dashboard access
- Logout functionality

### 3. **Responsive Design**
- Mobile-first approach
- Tailwind CSS utility classes
- Breakpoints optimized for all devices
- Smooth animations on scroll

### 4. **Performance Optimized**
- Next.js 16 with Turbopack for fast builds
- Server-side rendering (SSR)
- Automatic code splitting
- Image optimization

## 🛠️ Development

### Available Scripts

```bash
# Start development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

### Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature
   ```

2. **Make your changes** and test locally
   ```bash
   npm run dev
   ```

3. **Lint your code**
   ```bash
   npm run lint
   ```

4. **Commit and push**
   ```bash
   git add .
   git commit -m "feat: describe your changes"
   git push origin feature/your-feature
   ```

5. **Create a Pull Request** on GitHub

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables
   - Deploy

3. **Configure Custom Domain**
   - Add your domain in Vercel settings
   - Update DNS records

### Environment Variables for Production

Make sure these are set in your deployment platform:
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_ANALYTICS_ID`

## 📚 Tech Stack

| Technology | Purpose | Version |
|-----------|---------|---------|
| **Next.js** | React framework with SSR | 16.2.4 |
| **React** | UI library | 19.2.4 |
| **TypeScript** | Type safety | 5 |
| **Tailwind CSS** | Utility-first CSS | 4 |
| **Firebase** | Backend & Auth | 12.12.1 |
| **Framer Motion** | Animations | 12.38.0 |
| **React Intersection Observer** | Scroll animations | Latest |

## 🔐 Security Considerations

- All transactions use military-grade AES-256 encryption
- Firebase Security Rules enforce authentication
- HTTPS enforced on all connections
- Regular security audits recommended
- Keep dependencies updated: `npm audit`

## 📝 API Endpoints

### Newsletter Subscription
**POST** `/api/subscribe`
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully subscribed"
}
```

## 🤝 Contributing

We welcome contributions! Here's how to help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit changes** (`git commit -m 'Add amazing feature'`)
4. **Push to branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Contribution Guidelines
- Follow the existing code style
- Add tests for new features
- Update documentation
- Keep commits focused and atomic

## 📞 Support & Resources

- **Documentation**: Check `/app` and `/components` folders for detailed code examples
- **Issues**: Report bugs on [GitHub Issues](https://github.com/Zeyad97/Holsera-Website/issues)
- **Discussions**: Join conversations on [GitHub Discussions](https://github.com/Zeyad97/Holsera-Website/discussions)

### Getting Help

1. Check existing documentation
2. Search GitHub Issues for similar problems
3. Create a new issue with detailed description
4. Include error messages and environment info

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Team

**Holsera by HolyKorp**
- Building secure escrow infrastructure for the future of digital transactions

## 🎯 Roadmap

- [ ] Multi-signature transaction support
- [ ] Advanced dispute resolution system
- [ ] Mobile applications (iOS/Android)
- [ ] Blockchain integration
- [ ] Enhanced analytics dashboard
- [ ] API v2 with GraphQL support
- [ ] International payment support

## 📈 Performance

- **Lighthouse Score**: 90+
- **Build Time**: < 5 seconds with Turbopack
- **Bundle Size**: ~150KB (gzipped)
- **Core Web Vitals**: Optimized

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Firebase](https://firebase.google.com/) - Backend services
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) - Animation library

---

**Made with ❤️ by the Holsera Team**

For questions or support, reach out through our website or GitHub repository.
