# Atlas WonderLab — Developer Quick Reference

## 🚀 Quick Start

```bash
npm install
cp .env.example .env.local
# Edit .env.local with Supabase credentials
npm run dev
```

Open http://localhost:3000

## 📂 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (public)/          # Public pages
│   ├── auth/              # Authentication
│   ├── dashboard/         # Authenticated pages
│   ├── api/               # API routes
│   └── admin/             # Admin pages
├── components/            # React components
│   ├── layout/            # Nav, Footer
│   ├── discover/          # Wonder Garden
│   ├── experiments/       # Experiment Studio
│   ├── playground/        # Model Playground
│   ├── projects/          # Wonder Projects
│   ├── library/           # Discovery Library
│   ├── shared/            # Forms, etc
│   └── ui/                # shadcn/ui components
├── lib/                   # Utilities
│   └── supabase/          # Supabase clients
├── types/                 # TypeScript types
└── data/                  # Seed data
```

## 🎨 Brand Colors

```css
--forest: oklch(0.28 0.1 155)        /* Primary green */
--gold: oklch(0.72 0.12 75)          /* Accent gold */
--ivory: oklch(0.97 0.01 90)         /* Light background */
--midnight: oklch(0.1 0.02 260)      /* Dark text */
--cyan: oklch(0.72 0.14 200)         /* Secondary cyan */
--amber: oklch(0.78 0.14 65)         /* Warm accent */
--lavender: oklch(0.75 0.1 290)      /* Soft purple */
```

## 🔑 Key Files

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Landing page |
| `src/app/discover/page.tsx` | Wonder Garden |
| `src/app/experiments/page.tsx` | Experiment Studio |
| `src/app/playground/page.tsx` | Model Playground |
| `src/app/dashboard/page.tsx` | User dashboard |
| `src/components/layout/nav.tsx` | Navigation |
| `src/data/models.ts` | Model catalogue |
| `src/data/experiments.ts` | Experiments |
| `src/data/library.ts` | Learning resources |
| `src/lib/supabase/server.ts` | Server client |
| `src/lib/supabase/client.ts` | Browser client |
| `src/types/index.ts` | Type definitions |

## 🔐 Authentication

### Protected Routes
- `/dashboard`
- `/my-experiments`
- `/my-projects`
- `/collections`
- `/profile`
- `/settings`
- `/workspace/[id]`

### Auth Flow
1. User signs up at `/auth/signup`
2. Email confirmation sent
3. Callback at `/auth/callback` exchanges code for session
4. Redirects to `/dashboard`

### Server-Side Auth Check
```typescript
import { createClient } from "@/lib/supabase/server";

const supabase = await createClient();
const { data: { user } } = await supabase.auth.getUser();
if (!user) redirect("/auth/login");
```

### Client-Side Auth Check
```typescript
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();
const { data: { user } } = await supabase.auth.getUser();
```

## 📊 Data Models

### Model
```typescript
{
  id: string;
  slug: string;
  name: string;
  developer: string;
  category: "general" | "african-language" | "visual" | "earth" | "creative" | "physical";
  description: string;
  capabilities: string[];
  modalities: string[];
  license: string;
  status: "available" | "coming-soon" | "research";
  tags: string[];
}
```

### Experiment
```typescript
{
  id: string;
  slug: string;
  title: string;
  description: string;
  type: "language" | "vision" | "voice" | "research" | "creative" | "earth";
  model_id?: string;
  user_id?: string;
  status: "draft" | "running" | "completed" | "failed";
  is_public: boolean;
  inputs?: Record<string, unknown>;
  outputs?: Record<string, unknown>;
  evaluation?: string;
  limitations?: string;
}
```

### Project
```typescript
{
  id: string;
  slug: string;
  title: string;
  description: string;
  models_used: string[];
  status: "ideation" | "in-progress" | "completed" | "published";
  is_public: boolean;
  user_id: string;
  tags: string[];
}
```

## 🛠️ Common Tasks

### Add a New Page
```bash
# Create route directory
mkdir -p src/app/new-page

# Create page.tsx
touch src/app/new-page/page.tsx
```

### Add a New Component
```bash
# Create component file
touch src/components/feature/my-component.tsx

# Export from component
export function MyComponent() { ... }
```

### Add a New API Route
```bash
# Create route file
touch src/app/api/feature/route.ts

# Implement handler
export async function POST(request: Request) {
  // Check auth
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  
  // Process request
  // Return response
}
```

### Use Supabase in Server Component
```typescript
import { createClient } from "@/lib/supabase/server";

export default async function MyPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("table_name")
    .select("*");
  
  return <div>{/* render data */}</div>;
}
```

### Use Supabase in Client Component
```typescript
"use client";

import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";

export function MyComponent() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("table_name")
      .select("*")
      .then(({ data }) => setData(data));
  }, []);
  
  return <div>{/* render data */}</div>;
}
```

## 🎯 Navigation Structure

### Public Routes
- `/` — Landing page
- `/about` — About WonderLab
- `/discover` — Wonder Garden (models)
- `/discover/models/[slug]` — Model detail
- `/experiments` — Experiment Studio
- `/experiments/[slug]` — Experiment detail
- `/playground` — Model Playground
- `/projects` — Wonder Projects
- `/projects/[slug]` — Project detail
- `/library` — Discovery Library
- `/library/[slug]` — Resource detail
- `/community` — Wonder Community
- `/community/[slug]` — Community post
- `/research` — Research & Wonder Engine
- `/contribute` — Contribute

### Auth Routes
- `/auth/login` — Sign in
- `/auth/signup` — Create account
- `/auth/callback` — OAuth callback
- `/auth/logout` — Sign out

### Authenticated Routes
- `/dashboard` — User dashboard
- `/my-experiments` — User experiments
- `/my-projects` — User projects
- `/collections` — Bookmarks
- `/profile` — User profile
- `/settings` — Account settings
- `/workspace/[id]` — Project workspace

### Admin Routes
- `/admin` — Admin dashboard
- `/admin/models` — Manage models
- `/admin/experiments` — Manage experiments
- `/admin/content` — Manage content
- `/admin/users` — Manage users

## 📦 Dependencies

- **next**: 16.5.3
- **react**: 19.3.1
- **typescript**: 5.x
- **tailwindcss**: 4.3.3
- **shadcn/ui**: Latest
- **supabase**: 2.109.0
- **zod**: 4.6.7
- **lucide-react**: 1.94.0

## 🧪 Testing

```bash
# Type check
npm run type-check

# Lint
npm run lint

# Build
npm run build

# Start production
npm start
```

## 📝 Environment Variables

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
SUPABASE_SERVICE_ROLE_KEY=your_key
HUGGINGFACE_API_TOKEN=optional
OLLAMA_BASE_URL=http://localhost:11434
```

## 🚀 Deployment

### Vercel
```bash
# Push to GitHub
git push origin main

# Vercel auto-deploys on push
# Set environment variables in Vercel dashboard
```

### Environment Setup
1. Create Supabase project
2. Set up authentication
3. Create database tables
4. Add environment variables to Vercel
5. Deploy

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Zod](https://zod.dev)

## 🤝 Contributing

1. Create a feature branch
2. Make changes
3. Run type-check and lint
4. Commit with clear messages
5. Push and create PR

---

**Happy coding! 🚀**
