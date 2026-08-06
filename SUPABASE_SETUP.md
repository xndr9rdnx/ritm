# Supabase setup

## 1. Create a project

1. Open Supabase Dashboard.
2. Create a new project.
3. Choose any project name, for example `ritm`.
4. Save the database password somewhere private.
5. Wait until the project is created.

## 2. Create the database tables

1. Open your Supabase project.
2. Go to `SQL Editor`.
3. Create a new query.
4. Paste the contents of `supabase/001_initial_schema.sql`.
5. Run the query.

This creates the first database structure:

- `groups`
- `students`
- `group_students`
- `lessons`
- `attendance`

## 3. Environment variables

The Vercel Supabase integration can create these variables automatically:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

The app uses only these two public variables in the browser.

Do not expose or paste secret variables into the app code:

- `SUPABASE_SECRET_KEY`
- `POSTGRES_PASSWORD`
- `POSTGRES_URL`
- `POSTGRES_PRISMA_URL`
- `POSTGRES_URL_NON_POOLING`

## 4. Add variables locally

Create `.env.local` from `.env.example` and fill in your Supabase values.

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

## 5. Add variables in Vercel

Open the Vercel project:

1. Go to `Settings`.
2. Open `Environment Variables`.
3. Add the same variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
4. Redeploy the site.
