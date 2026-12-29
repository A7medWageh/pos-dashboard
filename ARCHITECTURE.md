# System Architecture & Technical Specifications

## 1. System Overview
**Project**: 7AL Cloud POS & Enterprise Administration Platform (حل - 7lerp)  
**Architecture Paradigm**: Feature-Based Modular Architecture with Layered Decoupling  
**Primary Language / Direction**: Arabic (RTL) with bilingual readiness and dual-theme (Light / Dark Mode).  
**Tech Stack**: React 18, TypeScript (Strict), Vite, React Router v6, TanStack Query v5, Axios, React Hook Form, Zod, Zustand, Tailwind CSS, Lucide React.

---

## 2. Directory Layout & Layer Responsibilities

```
src/
├── app/                        # Application bootstrap, routing, and global providers
│   ├── App.tsx                 # Root component with Error Boundary
│   ├── router.tsx              # Declarative route configuration
│   └── providers/              # QueryClient, ThemeProvider, ToastProvider
│
├── assets/                     # SVG icons, logo vectors, branding
│
├── components/                 # Global, cross-feature reusable UI library
│   ├── ui/                     # Atomic UI primitives (Button, Input, Select, Modal, Badge, Toggle)
│   ├── feedback/               # Skeletons, ErrorState, EmptyState, Toast
│   ├── common/                 # Composed UI elements (DataTable, Pagination, SearchBar)
│   └── layout/                 # Layout shell (AppShell, Sidebar, Header, Breadcrumbs)
│
├── features/                   # Encapsulated business features
│   ├── dashboard/              # KPI cards, Revenue chart, Subscription donut, Inactive users
│   ├── managers/               # Admin / Manager CRUD, details modal, add/edit/delete modals
│   ├── applications/           # Apps list, Add-ons, Subscribed companies, Package builder
│   ├── companies/              # Multi-tab filtered companies directory, subscription statuses
│   ├── coupons/                # Discount coupon management (scaffolded)
│   ├── whatsapp/               # WhatsApp integration module (scaffolded)
│   └── website/                # Website builder & public portal configuration (scaffolded)
│
├── services/api/               # Network & HTTP communication infrastructure
│   ├── client.ts               # Axios singleton with environment base URL
│   ├── endpoints.ts            # Centralized endpoint definitions
│   ├── errorHandler.ts         # HTTP status to Domain Error normalization
│   ├── interceptors.ts         # Request/response interceptors (token injection, 401 handling)
│   └── types.ts                # Generic ApiResponse<T>, PaginatedResponse<T>, ApiError
│
├── mocks/                      # Mock fixtures and isolated mock adapters
│   ├── data/                   # Realistic test datasets for offline/development execution
│   └── mockAdapter.ts          # Zero-leakage mock provider switch
│
├── stores/                     # Minimal client-only UI state (Zustand)
│   ├── themeStore.ts           # Light / Dark mode persistence
│   └── layoutStore.ts          # Sidebar collapse / expand state
│
├── types/                      # Global type contracts
├── utils/                      # Pure utility functions (formatting, date, styling helpers)
└── styles/                     # Tailwind directives, custom scrollbars, animations
```

---

## 3. Layer Separation & Data Flow

```
┌────────────────────────────────────────────────────────┐
│                   UI Component                         │
│   (Presentation only; renders data, loading, errors)   │
└───────────────────────────┬────────────────────────────┘
                            │ Custom Hook invocation
                            ▼
┌────────────────────────────────────────────────────────┐
│                   Feature Hook                         │
│        (TanStack Query - useQuery / useMutation)       │
└───────────────────────────┬────────────────────────────┘
                            │ Calls Service
                            ▼
┌────────────────────────────────────────────────────────┐
│                 Feature API Service                    │
│      (e.g., managerService.ts, applicationService.ts)  │
│  - Returns Promise<ApiResponse<T>>                     │
│  - Validates and maps DTOs to Domain types             │
└───────────────────────────┬────────────────────────────┘
                            │ HTTP Call
                            ▼
┌────────────────────────────────────────────────────────┐
│                 Centralized API Client                 │
│                 (services/api/client.ts)               │
│  - Axios Singleton, Interceptors, Normalization        │
└────────────────────────────────────────────────────────┘
```

1. **No Backend URL Leakage**: Components never interact with HTTP directly.
2. **Predictable Mutation Lifecycle**: Every mutation provides explicit loading indicators, locks duplicate submissions, triggers toast alerts, and updates TanStack cache.
3. **State Completeness**: Every screen implements Loading Skeleton, Empty State, Error State, and Success State.

---

## 4. Theme & RTL Support
- Native `dir="rtl"` applied at `<html>` element.
- Tailwind `dark:` variant class-based dark mode switcher (`themeStore` with `localStorage` persistence).
- Responsive grid and flexbox flows utilizing RTL logical properties (`start`, `end`, `ms-`, `me-`).

