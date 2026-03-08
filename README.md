# Mi Día 🗓

App de gestión del tiempo construida con **Next.js 14 (App Router) + TypeScript**.  
Paleta: **Dark Coffee `#3E2723`** + **Tea Green `#DDF4C9`**.

---

## Setup rápido

```bash
# 1. Instala dependencias
npm install

# 2. Corre en desarrollo
npm run dev

# 3. Abre en el browser
open http://localhost:3000
```

---

## Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx          ← fuentes, metadata, providers globales
│   ├── page.tsx            ← redirect a /tareas
│   ├── tareas/page.tsx     ← lista de tareas + add bar
│   ├── guia/
│   │   ├── page.tsx        ← shell
│   │   └── GuiaClient.tsx  ← guía personalizada de tu rutina
│   ├── matriz/page.tsx     ← Matriz de Eisenhower
│   └── reglas/page.tsx     ← 7 reglas del sistema
│
├── components/
│   ├── TopBar.tsx          ← header con anillo de progreso
│   ├── BottomNav.tsx       ← navegación inferior (Next/Link)
│   ├── PhaseBanner.tsx     ← banner que detecta la hora del día
│   ├── TaskCard.tsx        ← tarjeta individual de tarea
│   └── GuideCard.tsx       ← acordeón de la guía
│
├── context/
│   └── TasksContext.tsx    ← estado global con React Context + localStorage
│
├── lib/
│   ├── types.ts            ← interfaces TypeScript
│   └── tasks.ts            ← lógica pura (CRUD, matriz, fases, helpers)
│
└── styles/
    └── globals.css         ← variables CSS + todos los estilos
```

---

## Cómo escalar

### 1. Agregar Supabase (persistencia real)

```bash
npm install @supabase/supabase-js
```

Crea `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=tu_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_key
```

Reemplaza `loadTasks` / `saveTasks` en `src/lib/tasks.ts` con llamadas a Supabase.  
El resto de la app no cambia — toda la lógica está en `lib/`.

### 2. Agregar autenticación

```bash
npm install @supabase/auth-helpers-nextjs
```

Supabase Auth funciona directo con Next.js App Router.

### 3. Deploy como PWA

```bash
npm install next-pwa
```

Agrega en `next.config.js`:
```js
const withPWA = require('next-pwa')({ dest: 'public' })
module.exports = withPWA({ /* tu config */ })
```

Luego despliega en Vercel: `git push` y listo.

---

## Comandos útiles

```bash
npm run dev     # desarrollo con hot reload
npm run build   # build de producción
npm run lint    # ESLint
```
