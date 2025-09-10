# Nimbus Keyboards

Nimbus Keyboards is a modern e-commerce platform for custom mechanical keyboards featuring an interactive 3D product configurator, real-time animations, and a seamless shopping experience.

![Nimbus Keyboards Preview](public/preview.jpg)

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Key Components](#key-components)
- [Development](#development)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Interactive 3D Product Visualization**: Real-time 3D rendering of keyboards with dynamic animations using Three.js
- **Switch Playground**: Interactive switch testing with realistic sound effects
- **E-commerce Integration**: Secure payment processing with Stripe
- **Content Management**: Dynamic content management with Prismic CMS
- **Responsive Design**: Fully responsive UI that works on all devices
- **Advanced Animations**: Smooth animations and transitions powered by GSAP
- **Performance Optimized**: Code splitting, lazy loading, and performance optimizations
- **SEO Optimized**: Proper metadata and Open Graph tags for better search visibility

## Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - Latest version of the React library
- **TypeScript** - Type-safe JavaScript development
- **Tailwind CSS** - Utility-first CSS framework
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for React Three Fiber
- **GSAP** - Professional animation library
- **Prismic** - Headless CMS for content management

### Backend & Services
- **Stripe** - Payment processing
- **Prismic CMS** - Content management system
- **Vercel** - Deployment platform

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Slice Machine** - Component development tool

## Architecture

This project follows a modern component-based architecture with a clear separation of concerns:

```
src/
├── app/              # Next.js app router pages and API routes
├── components/       # Reusable UI components
├── slices/           # Prismic slice components
├── lib/              # Utility functions and helpers
└── types/            # TypeScript type definitions
```

The application uses Prismic's Slice Machine for component-based content management, allowing for flexible page composition through reusable content slices.

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm, yarn, or pnpm package manager
- A Prismic CMS account
- Stripe account for payment processing

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nimbus-keyboards
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Stripe API Keys (required for checkout functionality)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here

# Prismic CMS (required for content management)
NEXT_PUBLIC_PRISMIC_ENVIRONMENT=your-prismic-repo-name

# Next.js
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

You can copy the `.env.example` file to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

## Project Structure

```
.
├── customtypes/          # Prismic custom types
├── public/               # Static assets
├── src/
│   ├── app/              # Next.js app router
│   │   ├── api/          # API routes
│   │   └── ...           # App pages
│   ├── components/       # Shared components
│   ├── slices/           # Prismic slice components
│   ├── lib/              # Utility functions
│   └── prismicio.ts      # Prismic client configuration
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── ...
```

## Key Components

### 3D Keyboard Visualization
The project features a highly detailed 3D keyboard model with:
- Interactive key animations
- Switch visualization
- Realistic materials and lighting
- Performance optimized rendering

### Switch Playground
An interactive component that allows users to:
- Test different switch types (red, blue, brown, black)
- Hear authentic switch sounds
- Compare switch characteristics

### Hero Section
A visually stunning landing page with:
- Animated text transitions
- Dynamic background gradients
- Scroll-triggered animations
- 3D scene integration

### E-commerce Integration
Secure payment processing with:
- Stripe checkout integration
- Product management via Prismic CMS
- Order processing and confirmation

## Development

### Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the application for production
- `npm run start` - Starts the production server
- `npm run lint` - Runs ESLint for code linting
- `npm run slicemachine` - Starts Slice Machine for component development

### Component Development

This project uses Prismic's Slice Machine for component development:
```bash
npm run slicemachine
```

### Code Quality

The project uses ESLint and Prettier for code quality:
- ESLint for JavaScript/TypeScript linting
- Prettier for code formatting
- Husky for git hooks (if configured)

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Environment Variables for Production

Make sure to set the same environment variables in your production environment as described in the [Environment Variables](#environment-variables) section.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgements

- [Next.js](https://nextjs.org/)
- [Three.js](https://threejs.org/)
- [GSAP](https://greensock.com/gsap/)
- [Prismic](https://prismic.io/)
- [Stripe](https://stripe.com/)
- [Tailwind CSS](https://tailwindcss.com/)