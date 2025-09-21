# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production (runs TypeScript compiler first, then Vite build)
- `npm run lint` - Run ESLint on all files
- `npm run preview` - Preview production build locally

## Architecture

This is a React + TypeScript + Vite application implementing a restaurant search interface using the Yelp API.

### Path Aliases

The project uses TypeScript path mapping for cleaner imports:
- `@/*` → `src/*`
- `@/components/*` → `src/components/*`
- `@/hooks/*` → `src/hooks/*`
- `@/types/*` → `src/types/*`
- `@/config/*` → `src/config/*`
- `@/utils/*` → `src/utils/*`

### API Integration

**Configuration**: Centralized in `src/config/api.ts`
- Uses environment variables `VITE_YELP_URL` and `VITE_YELP_API_KEY`
- Provides utility functions `getApiHeaders()` and `buildApiUrl()`
- Validates configuration at startup

**Data Fetching**: Custom hook `useRestaurants` in `src/hooks/useRestaurants/`
- Supports lazy loading with `immediate` option
- Configurable search parameters (location, term, sorting, pagination, price, categories)
- Returns `{ data, isLoading, error, fetchData, clearResults }`
- Implements request cancellation with AbortController
- Uses fetch API (not axios) per project requirements

### Type System

**Restaurant Types**: `src/types/restaurant.ts`
- `IRestaurant` - Main restaurant entity
- `IRestaurantSearchResponse` - API response structure
- Domain-focused naming (Restaurant vs Yelp-specific)

**Generic Types**: `src/types/index.ts`
- `IDataResponse<T>` - Standard async operation state
- `IApiConfig` - API configuration structure
- Hook-specific interfaces

### Component Structure

**RestaurantCard**: `src/components/RestaurantCard/`
- Uses SCSS modules for styling
- Props: `name`, `price`, `rating`
- Implements star rating display logic

### Environment Setup

The application expects these environment variables:
- `VITE_YELP_URL` - Yelp API base URL
- `VITE_YELP_API_KEY` - Yelp API authentication token

### Development Patterns

**Hook Usage Patterns**:
```typescript
// Lazy loading (default)
const { data, fetchData } = useRestaurants();

// Immediate loading
const { data, isLoading } = useRestaurants({ immediate: true });

// With initial parameters
const { data } = useRestaurants({
  immediate: true,
  initialParams: { location: "San Francisco" }
});
```

**TypeScript Configuration**: Uses project references with separate configs for app (`tsconfig.app.json`) and build tools (`tsconfig.node.json`)

## Code Guidelines

**Naming Conventions**:
- Interfaces must start with `I` prefix (e.g., `IRestaurant`, `IApiConfig`)
- Types must start with `T` prefix (e.g., `TRestaurantResponseData`)

**Type Organization**:
- All types and interfaces must be centralized in `src/types/index.ts`
- Do not create separate type files - consolidate everything in the main types index
- Import types using path aliases: `import type { IRestaurant } from "@/types"`