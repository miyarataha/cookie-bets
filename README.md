# Cookie Bets

A French-first virtual sports-betting demo app (no real money — "cookies" are a fictional currency). Built with React 19, TypeScript, Vite, Tailwind CSS, Zustand, and Supabase.

## Setup

1. Install dependencies: `npm install`
2. Create a [Supabase](https://supabase.com) project (the free tier is enough)
3. In the Supabase dashboard, open **SQL Editor → New query**, paste the contents of [`supabase/migration.sql`](supabase/migration.sql) and run it. This creates the `profiles`, `bets`, and `transactions` tables, sets up Row Level Security, and configures the new-user welcome bonus trigger and `place_bet` RPC function.
   - If you ran an earlier version of `migration.sql` that included `update`/`insert` policies on these tables, also run [`supabase/migration_2_fix_rls.sql`](supabase/migration_2_fix_rls.sql) — it removes those overly-permissive policies (all writes go through `place_bet`/`handle_new_user`, which bypass RLS by design).
4. In **Project Settings → API**, copy your Project URL and `anon`/`public` key.
5. Copy `.env.example` to `.env.local` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
6. (Recommended for this demo) In **Authentication → Providers → Email**, disable "Confirm email" so new accounts can log in immediately after registering.
7. Run `npm run dev`.

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
