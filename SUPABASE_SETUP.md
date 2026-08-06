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

## 3. Find the app keys

In Supabase, open the project connect/settings area and copy:

- Project URL
- Publishable key

For old Supabase projects this key can also be called `anon public`.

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
