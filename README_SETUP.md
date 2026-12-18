# Atlas WonderLab

**Explore Wonder. Discover Intelligence. Create Possibility.**

An open intelligence discovery and experimentation platform by [Atlas Sanctum](https://atlassanctum.me).

## 🚀 Quick Start

### Prerequisites

- Node.js 20.9 or later
- npm, pnpm or another compatible package manager
- A Supabase project for database and authentication
- (Optional) Ollama or inference provider account for real model experiments

### Installation

```bash
# Clone the repository
git clone https://github.com/atlasanctum/atlas-wonderlab.git
cd atlas-wonderlab

# Install dependencies
npm install

# Create environment configuration
cp .env.example .env.local
```

### Environment Setup

Edit `.env.local` with your configuration:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Optional: Inference providers
HUGGINGFACE_API_TOKEN=your_token
OLLAMA_BASE_URL=http://localhost:11434
```

### Database Setup

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Run migrations (coming in Phase 2)
3. Seed initial data (models, experiments, resources)

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages and routes
│   ├── (public)/          # Public pages
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Authenticated user pages
│   ├── api/               # API routes
│   └── admin/             # Admin pages
├── components/            # React components
│   ├── layout/            # Navigation, footer
│   ├── discover/          # Wonder Garden components
│   ├── experiments/       # Experiment Studio components
│   ├── playground/        # Model Playground components
│   ├── projects/          # Wonder Projects components
│   ├── library/           # Discovery Library components
│   ├── community/         # Wonder Community components
│   └── shared/            # Shared components (forms, etc)
├── lib/                   # Utilities and helpers
│   └── supabase/          # Supabase client setup
├── types/                 # TypeScript type definitions
└── data/                  # Seed data and constants
```

## 🏗️ Architecture

- **Framework**: Next.js 16 with App Router
- **UI**: React 19 with Tailwind CSS and shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Validation**: Zod
- **Deployment**: Vercel

## 🗺️ Development Roadmap

### Phase 1 — Living Discovery Platform ✅ (Current)
- [x] Landing page and product identity
- [x] Wonder Garden (model catalogue)
- [x] Experiment gallery
- [x] Discovery Library
- [x] User authentication
- [x] Personal dashboard
- [x] Project creation UI
- [ ] Database schema and migrations

### Phase 2 — Interactive Laboratory
- [ ] Model inference integrations
- [ ] Interactive Model Playground (real inference)
- [ ] Experiment execution
- [ ] Model output comparison
- [ ] Experiment history
- [ ] Image and document inputs
- [ ] Provider configuration

### Phase 3 — Wonder Engine
- [ ] AI-assisted experiment design
- [ ] Research question exploration
- [ ] Model recommendations
- [ ] Evidence-linked research briefs
- [ ] Experiment templates
- [ ] Guided learning pathways

### Phase 4 — Collaborative Discovery
- [ ] Public experiment publishing
- [ ] Community projects
- [ ] Research collaboration
- [ ] Reproducible evaluations
- [ ] Shared datasets
- [ ] Contributor ecosystem

## 🔐 Security

- Supabase Auth for secure authentication
- Row Level Security (RLS) for database access control
- Server-side API routes for sensitive operations
- Environment variables for credentials (never exposed to client)
- HTTPS enforced in production

## 🌍 Contributing

We welcome contributions from developers, researchers, designers, educators and curious innovators.

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📝 License

[Specify your license here]

## 🤝 Support

- [Documentation](https://docs.atlassanctum.me)
- [GitHub Issues](https://github.com/atlasanctum/atlas-wonderlab/issues)
- [Community Discussions](https://github.com/atlasanctum/atlas-wonderlab/discussions)

---

**Atlas WonderLab** — *Explore Wonder. Discover Intelligence. Create Possibility.*

An initiative by [Atlas Sanctum](https://atlassanctum.me).
