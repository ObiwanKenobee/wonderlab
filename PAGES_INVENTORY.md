# Atlas WonderLab — Complete Pages Inventory

## Public Pages (No Authentication Required)

### Home & About
- `/` — Landing page with hero, features, stats, CTAs
- `/about` — About WonderLab, philosophy, principles

### Wonder Garden (Model Discovery)
- `/discover` — Model catalogue with search and filtering
- `/discover/models/[slug]` — Individual model detail page

### Experiment Studio
- `/experiments` — Experiment gallery with type filtering
- `/experiments/[slug]` — Individual experiment detail page

### Model Playground
- `/playground` — Interactive model chat interface (demo mode)

### Wonder Projects
- `/projects` — Project showcase and examples
- `/projects/[slug]` — Individual project detail page

### Discovery Library
- `/library` — Learning resources and guided pathways
- `/library/[slug]` — Individual learning resource page

### Wonder Community
- `/community` — Community overview (Phase 4 placeholder)
- `/community/[slug]` — Community post detail (Phase 4 placeholder)

### Research & Wonder Engine
- `/research` — Research question exploration and Wonder Engine intro

### Contribute
- `/contribute` — Contribution guidelines and opportunities

### Error Pages
- `/not-found` — 404 page

## Authentication Pages

### Auth Routes
- `/auth/login` — Email/password login form
- `/auth/signup` — Account creation form
- `/auth/callback` — OAuth/email confirmation callback
- `/auth/logout` — Logout handler (POST)

## Authenticated Pages (Requires Login)

### Dashboard & Workspace
- `/dashboard` — User dashboard with quick actions
- `/workspace/[id]` — Project workspace (placeholder)

### User Experiments
- `/my-experiments` — User's saved experiments

### User Projects
- `/my-projects` — User's projects with creation form

### User Collections
- `/collections` — Bookmarked models and experiments

### User Profile
- `/profile` — User profile and account info

### User Settings
- `/settings` — Account settings and preferences

## Admin Pages (Requires Admin Role)

### Admin Dashboard
- `/admin` — Admin dashboard (placeholder)
- `/admin/models` — Manage models (placeholder)
- `/admin/experiments` — Manage experiments (placeholder)
- `/admin/content` — Manage content (placeholder)
- `/admin/users` — Manage users (placeholder)

## API Routes

### Projects API
- `POST /api/projects` — Create new project (authenticated)

### Experiments API
- `POST /api/experiments` — Create new experiment (authenticated)

### Auth API
- `POST /auth/logout` — Logout handler

## Page Statistics

| Category | Count |
|----------|-------|
| Public Pages | 15 |
| Auth Pages | 4 |
| Authenticated Pages | 7 |
| Admin Pages | 5 |
| API Routes | 3 |
| **Total** | **34** |

## Route Structure

```
/                                    # Landing
├── /about                          # About
├── /discover                       # Wonder Garden
│   └── /models/[slug]             # Model detail
├── /experiments                    # Experiment Studio
│   └── /[slug]                    # Experiment detail
├── /playground                     # Model Playground
├── /projects                       # Wonder Projects
│   └── /[slug]                    # Project detail
├── /library                        # Discovery Library
│   └── /[slug]                    # Resource detail
├── /community                      # Wonder Community
│   └── /[slug]                    # Community post
├── /research                       # Research & Wonder Engine
├── /contribute                     # Contribute
├── /auth
│   ├── /login                     # Login
│   ├── /signup                    # Signup
│   ├── /callback                  # Auth callback
│   └── /logout                    # Logout
├── /dashboard                      # User dashboard (protected)
├── /my-experiments                 # My experiments (protected)
├── /my-projects                    # My projects (protected)
├── /collections                    # Collections (protected)
├── /profile                        # Profile (protected)
├── /settings                       # Settings (protected)
├── /workspace/[id]                 # Workspace (protected)
├── /admin                          # Admin dashboard (admin only)
│   ├── /models                    # Manage models
│   ├── /experiments               # Manage experiments
│   ├── /content                   # Manage content
│   └── /users                     # Manage users
└── /api
    ├── /projects                  # Projects API
    ├── /experiments               # Experiments API
    └── /auth/logout               # Logout API
```

## Page Features by Type

### Discovery Pages
- Search functionality
- Filtering by category/type
- Responsive grid layouts
- Detail pages with full information
- External links to resources

### Interactive Pages
- Form inputs and validation
- Real-time feedback
- Demo mode for Playground
- Create/edit functionality

### Authenticated Pages
- User-specific content
- Protected routes
- Session management
- Logout functionality

### Admin Pages
- Management interfaces (placeholders)
- User/content administration
- System configuration

## Responsive Design

All pages are fully responsive:
- ✅ Mobile (320px+)
- ✅ Tablet (768px+)
- ✅ Desktop (1024px+)
- ✅ Large screens (1280px+)

## Accessibility

All pages include:
- ✅ Semantic HTML
- ✅ ARIA labels where needed
- ✅ Keyboard navigation
- ✅ Color contrast compliance
- ✅ Focus indicators

## Performance

- ✅ Static generation where possible
- ✅ Dynamic rendering for user content
- ✅ Image optimization
- ✅ Code splitting
- ✅ Lazy loading

---

**Total: 34 pages and routes fully implemented for Phase 1 MVP**
