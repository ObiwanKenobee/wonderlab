# Supabase Setup Guide

## Quick Start Without Supabase

The application now works without Supabase configured! You can explore all public pages:
- Landing page
- Wonder Garden (model catalogue)
- Experiment Studio
- Model Playground (demo mode)
- Discovery Library
- And more...

Protected pages (dashboard, projects, etc.) will show a configuration message.

## Setting Up Supabase

### Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in project details:
   - **Name**: Atlas WonderLab
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to you
5. Click "Create new project"

### Step 2: Get Your API Keys

1. Go to **Settings** → **API**
2. Copy these values:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role secret` → `SUPABASE_SERVICE_ROLE_KEY`

### Step 3: Configure Environment Variables

1. Open `.env.local` in your project
2. Add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

3. Save the file

### Step 4: Create Database Tables

Run these SQL commands in Supabase SQL Editor:

```sql
-- Users table (managed by Supabase Auth)
-- No need to create - Supabase handles this

-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE,
  display_name TEXT,
  bio TEXT,
  avatar_url TEXT,
  website TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  inspiration TEXT,
  models_used TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'ideation',
  is_public BOOLEAN DEFAULT FALSE,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Experiments table
CREATE TABLE experiments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL,
  model_id TEXT,
  status TEXT DEFAULT 'draft',
  is_public BOOLEAN DEFAULT FALSE,
  inputs JSONB,
  outputs JSONB,
  evaluation TEXT,
  limitations TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Collections table
CREATE TABLE collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Collection items (models and experiments)
CREATE TABLE collection_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id UUID NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL, -- 'model' or 'experiment'
  item_id TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiments ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE collection_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for projects
CREATE POLICY "Public projects are viewable by everyone" ON projects
  FOR SELECT USING (is_public = true OR auth.uid() = user_id);

CREATE POLICY "Users can create projects" ON projects
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own projects" ON projects
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own projects" ON projects
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for experiments
CREATE POLICY "Public experiments are viewable by everyone" ON experiments
  FOR SELECT USING (is_public = true OR auth.uid() = user_id);

CREATE POLICY "Users can create experiments" ON experiments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own experiments" ON experiments
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own experiments" ON experiments
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for collections
CREATE POLICY "Public collections are viewable by everyone" ON collections
  FOR SELECT USING (is_public = true OR auth.uid() = user_id);

CREATE POLICY "Users can create collections" ON collections
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own collections" ON collections
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own collections" ON collections
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for collection items
CREATE POLICY "Users can view items in public collections" ON collection_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM collections
      WHERE collections.id = collection_items.collection_id
      AND (collections.is_public = true OR collections.user_id = auth.uid())
    )
  );

CREATE POLICY "Users can add items to their collections" ON collection_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM collections
      WHERE collections.id = collection_items.collection_id
      AND collections.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete items from their collections" ON collection_items
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM collections
      WHERE collections.id = collection_items.collection_id
      AND collections.user_id = auth.uid()
    )
  );
```

### Step 5: Set Up Authentication

1. Go to **Authentication** → **Providers**
2. Enable **Email** (should be enabled by default)
3. Go to **Email Templates**
4. Customize confirmation email if desired

### Step 6: Configure Email Settings (Optional)

1. Go to **Settings** → **Email**
2. Configure SMTP if you want custom emails
3. Or use Supabase's default email service

### Step 7: Test the Setup

1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Try signing up at `/auth/signup`

3. Check your email for confirmation link

4. After confirming, you should be able to access `/dashboard`

## Troubleshooting

### "Supabase Not Configured" Message

This means your environment variables aren't set. Check:
1. `.env.local` file exists
2. Variables are spelled correctly
3. No extra spaces or quotes
4. Restart dev server after changes

### Authentication Not Working

1. Check Supabase project is active
2. Verify API keys are correct
3. Check email provider is enabled
4. Look at Supabase logs for errors

### Database Errors

1. Verify tables were created successfully
2. Check Row Level Security policies
3. Ensure user is authenticated before accessing protected data

## Next Steps

Once Supabase is set up:

1. **Phase 2**: Implement real model inference
2. **Phase 3**: Build Wonder Engine
3. **Phase 4**: Enable community features

## Resources

- [Supabase Docs](https://supabase.com/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Database](https://supabase.com/docs/guides/database)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

---

**Questions?** Check the [Supabase documentation](https://supabase.com/docs) or open an issue on GitHub.
