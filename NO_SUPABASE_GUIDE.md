# Running Atlas WonderLab Without Supabase

The application is designed to work gracefully with or without Supabase configured.

## ✅ What Works Without Supabase

### Public Pages (Full Access)
- ✅ Landing page
- ✅ About page
- ✅ Wonder Garden (model catalogue with search/filter)
- ✅ Model detail pages
- ✅ Experiment Studio (gallery with filtering)
- ✅ Experiment detail pages
- ✅ Model Playground (demo mode)
- ✅ Wonder Projects showcase
- ✅ Discovery Library with learning pathways
- ✅ Resource detail pages
- ✅ Wonder Community overview
- ✅ Research & Wonder Engine
- ✅ Contribute page
- ✅ 404 page

### Features Available
- ✅ Browse all models
- ✅ Search and filter models
- ✅ Read experiment details
- ✅ Try Model Playground (demo responses)
- ✅ Explore learning resources
- ✅ View all public content

## ❌ What Requires Supabase

### Protected Features
- ❌ User authentication (signup/login)
- ❌ Personal dashboard
- ❌ Save experiments
- ❌ Create projects
- ❌ User collections
- ❌ User profile
- ❌ Account settings

When you try to access these without Supabase configured, you'll see a helpful message:

> "Supabase is not configured. Please set up your environment variables."

## 🚀 Quick Start (No Supabase)

```bash
# 1. Clone and install
git clone https://github.com/ObiwanKenobee/wonderlab.git
cd wonderlab
npm install

# 2. Run development server (no .env.local needed!)
npm run dev

# 3. Open browser
# http://localhost:3000
```

That's it! Explore all public pages without any configuration.

## 🔧 Add Supabase Later

When you're ready to enable authentication and user features:

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Copy your API keys
3. Create `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
   SUPABASE_SERVICE_ROLE_KEY=your_key
   ```
4. Restart dev server
5. Authentication and user features will now work

See [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for detailed setup instructions.

## 🎯 Error Handling

If you try to use authentication features without Supabase:

**Signup/Login**
- Shows: "Supabase is not configured. Please set up your environment variables."
- Action: Set up Supabase or skip authentication

**Create Project**
- Shows: "Supabase is not configured. Please set up your environment variables."
- Action: Set up Supabase or use public pages

**Dashboard/Protected Pages**
- Shows: "Supabase Not Configured" message
- Action: Set up Supabase to access

## 📊 Deployment Without Supabase

You can deploy to Vercel without Supabase:

1. Push to GitHub
2. Connect to Vercel
3. Deploy (no environment variables needed)
4. All public pages work immediately

Add Supabase credentials later to enable authentication.

## 🌟 Best For

**Without Supabase:**
- Exploring the UI/UX
- Testing public features
- Demoing the platform
- Development without backend
- Static hosting

**With Supabase:**
- Full production deployment
- User authentication
- Saving user data
- Community features
- Complete functionality

## 📝 Summary

| Feature | Without Supabase | With Supabase |
|---------|------------------|---------------|
| Browse models | ✅ | ✅ |
| Search/filter | ✅ | ✅ |
| View experiments | ✅ | ✅ |
| Model Playground | ✅ (demo) | ✅ (demo) |
| Learning resources | ✅ | ✅ |
| Sign up | ❌ | ✅ |
| Login | ❌ | ✅ |
| Save experiments | ❌ | ✅ |
| Create projects | ❌ | ✅ |
| User dashboard | ❌ | ✅ |
| Collections | ❌ | ✅ |

---

**Start exploring Atlas WonderLab right now — no setup required!** 🚀

For full features, set up Supabase following [SUPABASE_SETUP.md](./SUPABASE_SETUP.md).
