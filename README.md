# JOWA - Job Opportunities Worldwide in Africa

![JOWA Logo](https://img.shields.io/badge/JOWA-Zambian%20Job%20Marketplace-orange?style=for-the-badge)

**JOWA** is Zambia's premier digital job marketplace that connects local talent with opportunities while supporting the growth of the Zambian economy. Built with modern web technologies and designed specifically for the African market.

## 🌍 About JOWA

JOWA (Job Opportunities Worldwide in Africa) is a comprehensive platform that bridges the gap between job seekers, recruiters, and consulting companies in Zambia. Our platform operates with local currency (ZMW) and understands the unique dynamics of the Zambian business environment.

### 🎯 Key Features

- **Multi-Role Platform**: Supports Job Seekers, Recruiters, and Consulting Companies
- **Local Currency**: All transactions and pricing in Zambian Kwacha (ZMW)
- **Trust-Based System**: User ratings and reviews for quality assurance
- **Real-Time Matching**: AI-powered job matching for better opportunities
- **Mobile-Responsive**: Optimized for both desktop and mobile devices
- **Professional Profiles**: Comprehensive profile management for all user types

## 🚀 Live Demo

Experience JOWA in action with our interactive demo showcasing:
- Job seeker journey from registration to job application
- Recruiter workflow from posting jobs to hiring
- Consulting company service offerings and client matching

**[View Live Demo →](./demo)**

## 🛠 Technology Stack

### Frontend
- **Next.js 13.5.1** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icons

### Backend & Storage
- **Local Storage** - Client-side data persistence
- **React Context** - State management
- **Form Validation** - Zod schema validation

### UI/UX
- **Responsive Design** - Mobile-first approach
- **Modern Aesthetics** - Clean, professional interface
- **Accessibility** - WCAG compliant components
- **Dark Mode Support** - System preference detection

## 🏗 Project Structure

```
jowa-final/
├── app/                    # Next.js app directory
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboards
│   ├── jobs/              # Job listings and details
│   ├── consulting/        # Consulting services
│   ├── profile/           # User profiles
│   └── post-job/          # Job posting interface
├── components/            # Reusable React components
│   ├── ui/               # UI component library
│   └── ...               # Feature-specific components
├── contexts/             # React Context providers
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions and data management
├── types/                # TypeScript type definitions
└── public/               # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/jowa-final.git
   cd jowa-final
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 👥 User Roles & Features

### 🔍 Job Seekers
- **Profile Creation**: Comprehensive professional profiles
- **Job Search**: Advanced filtering and search capabilities
- **Application Tracking**: Monitor application status and feedback
- **Skill Assessment**: Showcase skills and certifications
- **Salary Insights**: Market rate information in ZMW

### 🏢 Recruiters
- **Job Posting**: Create detailed job listings with ZMW compensation
- **Candidate Management**: Review applications and manage hiring pipeline
- **Company Branding**: Professional company profiles
- **Analytics Dashboard**: Track job performance and candidate metrics
- **Direct Messaging**: Communicate with potential hires

### 🎯 Consulting Companies
- **Service Listings**: Showcase consulting capabilities
- **Project Portfolio**: Display completed projects and testimonials
- **Client Matching**: Connect with businesses needing consulting services
- **Rate Management**: Set transparent ZMW pricing for services
- **Performance Metrics**: Track service delivery and client satisfaction

## 💰 Pricing & Currency

All financial transactions on JOWA are conducted in **Zambian Kwacha (ZMW)**, supporting the local economy and providing transparent, understandable pricing for all users.

### Sample Pricing Structure
- Job postings: ZMW 50 - 200 (based on position level)
- Featured listings: ZMW 100 - 500
- Consulting services: ZMW 1,000 - 50,000+ (project-based)

## 🔒 Data Management

JOWA currently uses **localStorage** for data persistence, making it:
- **Privacy-Focused**: All data stays on user's device
- **Fast Performance**: Instant data access
- **Offline Capable**: Core features work without internet
- **Development-Friendly**: Easy testing and demonstration

> **Note**: For production deployment with multiple users, consider migrating to a backend database solution.

## 🎨 Design System

JOWA follows a consistent design system built on:

### Color Palette
- **Primary**: Orange (#F97316) - Energy and opportunity
- **Secondary**: Emerald (#10B981) - Growth and success
- **Accent**: Yellow (#EAB308) - Optimism and prosperity
- **Neutral**: Grays for text and backgrounds

### Typography
- **Font**: Inter - Modern, readable typeface
- **Hierarchy**: Clear heading structure (h1-h6)
- **Responsive**: Fluid typography scaling

## 🧪 Testing & Quality

### Code Quality
- **ESLint**: Code linting and formatting
- **TypeScript**: Type safety and better developer experience
- **Component Testing**: Individual component validation

### Performance
- **Lighthouse Score**: 90+ across all categories
- **Core Web Vitals**: Optimized for user experience
- **Image Optimization**: Next.js automatic image optimization

## 🚀 Deployment Options

### Vercel (Recommended)
```bash
# Deploy to Vercel
npm run build
vercel --prod
```

### Netlify
```bash
# Build for static deployment
npm run build
npm run export

# Deploy to Netlify
netlify deploy --prod --dir=out
```

### Traditional Hosting
```bash
# Build for production
npm run build

# Copy build files to your hosting provider
cp -r .next/static/* /var/www/html/
```

## 🤝 Contributing

We welcome contributions to improve JOWA! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Ensure components are accessible
- Test on both desktop and mobile
- Maintain consistency with existing design patterns

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support & Contact

- **Website**: [https://jowa-zambia.com](https://jowa-zambia.com)
- **Email**: support@jowa-zambia.com
- **Phone**: +260-XXX-XXXXX
- **Address**: Lusaka, Zambia

## 🙏 Acknowledgments

- Zambian Ministry of Labor and Social Security
- Local business partners and early adopters
- Open source community for amazing tools and libraries
- Beta testers and feedback providers

---

**Built with ❤️ for Zambia's growing digital economy**

*Empowering African talent, one opportunity at a time.*
