# Shopping Mall Frontend

Next.js frontend for the shopping mall application.

## Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### Build for Production
```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── cart/            # Shopping cart page
│   ├── login/           # Login page
│   ├── my-page/         # User profile page
│   ├── products/        # Product listing page
│   ├── signup/          # Signup page
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # React components
│   ├── forms/          # Form components (Login, Signup)
│   ├── layout/         # Layout components (Navbar, Footer)
│   ├── pages/          # Page-level client components
│   └── ui/             # Reusable UI components
├── lib/                # Utility functions
│   ├── api.ts          # API client functions
│   └── helpers.ts      # Helper functions
└── store/              # Zustand state management
    ├── authStore.ts    # Authentication state
    └── cartStore.ts    # Shopping cart state
```

## Features

- 🔐 User authentication (signup/login)
- 🛍️ Product browsing and catalog
- 🛒 Shopping cart management
- 👤 User profile management
- 📱 Responsive design
- ⚡ Server-side rendering with Next.js
- 🎨 Styled with Tailwind CSS
- 🔄 State management with Zustand

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **API Client**: Fetch API

## Environment Variables

The frontend connects to the backend API at `http://localhost:3001` by default.

To change this, update the `API_BASE_URL` in `src/lib/api.ts`.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)
