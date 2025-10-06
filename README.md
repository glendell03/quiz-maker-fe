# Quiz App

A modern quiz application built with Next.js, featuring real-time quiz attempts and comprehensive question management.

## Quick Start

```bash
npm i
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **TanStack Query** - Server state management
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Axios** - HTTP client
- **Lucide React** - Icons

## Architecture

### Feature-Based Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── quiz/           # Quiz-specific components
│   └── question/       # Question-specific components
├── features/           # Feature modules
│   ├── quiz/           # Quiz management
│   ├── question/       # Question management
│   └── attempt/        # Quiz attempts
└── lib/                # Utilities and configurations
```

### Key Decisions

- **Feature-based organization** - Groups related functionality together for better maintainability
- **Separation of concerns** - API logic, hooks, and components are clearly separated
- **Type-safe API layer** - Centralized API client with TypeScript types
- **Optimistic updates** - TanStack Query for efficient data fetching and caching
- **Form validation** - Zod schemas with React Hook Form for robust form handling
