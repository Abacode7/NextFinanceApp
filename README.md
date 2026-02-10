# Next Finance App 💰

A modern, feature-rich personal finance dashboard built with Next.js 16, React 19, and Tailwind CSS v4. Track your income, expenses, savings, and investments with an elegant, responsive interface and real-time trend analysis.

## ✨ Features

- **📊 Financial Dashboard** - Comprehensive overview of your financial health with real-time trends
- **💸 Transaction Management** - Track income, expenses, savings, and investments
- **📈 Trend Analysis** - Visual indicators showing current vs. previous period performance
- **🌓 Dark Mode** - Seamless light/dark theme switching with persistent preferences
- **⚡ React Suspense** - Smooth loading states with skeleton screens
- **📱 Responsive Design** - Mobile-first approach that works beautifully on all devices
- **🎨 Modern UI** - Clean interface with Tailwind CSS v4 and Lucide icons
- **🔄 Real-time Updates** - Mock API server for rapid development and testing

## 🛠️ Tech Stack

### Core Framework
- **[Next.js 16.1.3](https://nextjs.org/)** - React framework with App Router
- **[React 19.2.3](https://react.dev/)** - Latest React with Server Components
- **[React DOM 19.2.3](https://react.dev/)** - React rendering for web

### Styling & UI
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[@tailwindcss/postcss](https://tailwindcss.com/)** - PostCSS integration
- **[@tailwindcss/forms](https://github.com/tailwindlabs/tailwindcss-forms)** - Beautiful form styles
- **[Lucide React](https://lucide.dev/)** - Beautiful & consistent icon library
- **[Geist Font](https://vercel.com/font)** - Vercel's modern font family

### Development Tools
- **[json-server](https://github.com/typicode/json-server)** - Mock REST API server
- **[ESLint 9](https://eslint.org/)** - Code linting with Next.js configuration
- **[PostCSS](https://postcss.org/)** - CSS transformation

### Architecture Patterns
- **App Router** - Modern Next.js routing with layouts and nested routes
- **Server Components** - Default server-side rendering for optimal performance
- **Client Components** - Strategic client-side interactivity where needed
- **React Suspense** - Streaming UI with granular loading states
- **Custom Hooks** - Reusable logic for dark mode and currency formatting

## 📂 Project Structure

```
next-finance-app/
├── app/                          # Next.js App Router
│   ├── dashboard/                # Dashboard feature
│   │   ├── components/           # Dashboard-specific components
│   │   │   ├── trend.js          # Server component for trend data
│   │   │   ├── trend-fallback.js # Loading state for trends
│   │   │   ├── transaction-list.js
│   │   │   └── transaction-list-fallback.js
│   │   ├── layout.js             # Dashboard layout with header/footer
│   │   └── page.js               # Dashboard page with Suspense boundaries
│   ├── playground/               # Development/testing area
│   ├── layout.js                 # Root layout with fonts
│   ├── page.js                   # Home page
│   └── globals.css               # Global styles & Tailwind config
├── components/                   # Shared UI components
│   ├── button.js                 # Reusable button component
│   ├── dark-mode-toggle.js       # Theme switcher (client component)
│   ├── input.js                  # Form input component
│   ├── label.js                  # Form label component
│   ├── page-header.js            # App header with branding
│   ├── select.js                 # Dropdown select component
│   ├── separator.js              # Visual divider component
│   ├── skeleton.js               # Loading skeleton component
│   ├── transaction-item.js       # Individual transaction display
│   ├── transaction-summary-item.js
│   └── trend.js                  # Base trend display component
├── hooks/                        # Custom React hooks
│   ├── use-dark-mode.js          # Dark mode state management
│   └── use-format-currency.js    # Currency formatting utility
├── db.json                       # Mock API database
├── jsconfig.json                 # Path aliases configuration
├── next.config.mjs               # Next.js configuration
├── postcss.config.mjs            # PostCSS configuration
├── eslint.config.mjs             # ESLint configuration
└── package.json                  # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd next-finance-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the mock API server**
   ```bash
   npm run json-server
   ```
   The API will be available at [http://localhost:3100](http://localhost:3100)

4. **Start the development server** (in a new terminal)
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the app

### Development with Delays (Optional)

To simulate slow network conditions and test loading states:

```bash
npm run json-server -- --delay=3000
```

This adds a 3-second delay to all API responses.

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build production-ready application |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint for code quality checks |
| `npm run json-server` | Start mock API server on port 3100 |

## 🔌 API Endpoints

The mock API server ([db.json](db.json)) provides the following endpoints:

### Transactions
- **GET** `/transactions` - Get all transactions
- **GET** `/transactions/:id` - Get single transaction
- **POST** `/transactions` - Create new transaction
- **PUT** `/transactions/:id` - Update transaction
- **DELETE** `/transactions/:id` - Delete transaction

**Transaction Schema:**
```json
{
  "id": 1,
  "amount": 100,
  "type": "Expense|Income|Saving|Investment",
  "description": "Description text",
  "category": "Category name",
  "created_at": "2023-03-15T23:00:00"
}
```

### Trends
- **GET** `/trends` - Get all trends
- **GET** `/trends/:type` - Get specific trend (Income, Expense, Saving, Investment)

**Trend Schema:**
```json
{
  "id": "Income",
  "amount": 4000,
  "prevAmount": 3000
}
```

## 🎨 Key Components

### Server Components
- **`app/dashboard/components/trend.js`** - Fetches and displays trend data
- **`app/dashboard/components/transaction-list.js`** - Fetches and groups transactions by date

### Client Components
- **`components/dark-mode-toggle.js`** - Interactive theme switcher
- **`components/transaction-item.js`** - Uses client hook for currency formatting

### Loading States
- **`components/skeleton.js`** - Animated loading placeholder
- **`*-fallback.js`** - Suspense fallback components

## 🎯 Custom Hooks

### `use-dark-mode.js`
Manages dark mode state with localStorage persistence and class-based theme switching.

### `use-format-currency.js`
Client-side hook for formatting numbers as currency with proper locale formatting.

## 🌈 Dark Mode Implementation

The app features a custom class-based dark mode implementation:

- **Custom Variant**: Defined in [app/globals.css](app/globals.css:7)
- **Theme Toggle**: Client component with local storage persistence
- **CSS Variables**: Uses Tailwind's dark variant (`.dark` class on `<html>`)

## 🔧 Configuration

### Path Aliases
The project uses `@/*` path aliases configured in [jsconfig.json](jsconfig.json):

```javascript
import Component from '@/components/component'  // instead of '../../../components/component'
```

### Tailwind CSS
Tailwind v4 is configured via PostCSS in [postcss.config.mjs](postcss.config.mjs) with the forms plugin for enhanced form styling.

## 📱 Responsive Design

The dashboard adapts seamlessly across device sizes:

- **Mobile** (default): Stacked layout, essential information only
- **Tablet** (md): 2-column trend grid, category badges visible
- **Desktop** (lg): 4-column trend grid, full details

## 🚀 Deployment

### Deploy to Vercel

The easiest way to deploy this Next.js app:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/next-finance-app)

Or manually:

```bash
npm run build
npm start
```

**Important**: Replace the mock API endpoints in production with a real backend service.

### Environment Variables

When deploying, update the API URLs:

```env
NEXT_PUBLIC_API_URL=https://your-api-url.com
```

Then update fetch calls in components to use the environment variable.

## 📚 Learn More

### Next.js Resources
- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features
- [Learn Next.js](https://nextjs.org/learn) - Interactive Next.js tutorial
- [Next.js GitHub](https://github.com/vercel/next.js) - Contribute to Next.js

### React Resources
- [React Documentation](https://react.dev/) - Learn React 19 features
- [Server Components](https://react.dev/reference/rsc/server-components) - Understanding RSC

### Tailwind CSS
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Utility classes reference
- [Tailwind v4 Beta](https://tailwindcss.com/blog/tailwindcss-v4-beta) - What's new in v4

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using Next.js 16, React 19, and Tailwind CSS v4**
