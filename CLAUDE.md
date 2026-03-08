# CLAUDE.md — PixelPort Codebase Guide

This file provides context, conventions, and workflows for AI assistants working in this repository.

---

## Project Overview

**PixelPort** is a full-stack pixel art portfolio web application for an artist/studio called PIXEL_CRAFT. It presents the artist's profile, projects, skills, services, and testimonials, and accepts contact form submissions.

- **Frontend**: React SPA served on `localhost:3000`
- **Backend**: FastAPI REST API served on `localhost:8000`
- **Database**: MongoDB (async, via Motor driver)

---

## Repository Structure

```
PixelPort/
├── frontend/               # React 19 SPA (Create React App + Craco)
│   ├── src/
│   │   ├── api/index.js        # Axios API client — all backend calls go here
│   │   ├── components/         # Page section components + Shadcn/UI primitives
│   │   │   ├── Header.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── WorksSection.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── SkillsSection.jsx
│   │   │   ├── ContactSection.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ui/             # 40+ Shadcn/UI components (do not edit manually)
│   │   ├── data/mock.js        # Static fallback/seed data (mirrors DB seed)
│   │   ├── hooks/use-toast.js  # Toast notification hook
│   │   ├── lib/utils.js        # cn() utility (clsx + tailwind-merge)
│   │   ├── App.js              # Root component
│   │   ├── index.js            # Entry point
│   │   └── index.css           # Global styles (Tailwind + Google Fonts)
│   ├── public/
│   ├── package.json
│   ├── craco.config.js         # Webpack overrides, ESLint, path aliases
│   ├── tailwind.config.js      # Dark mode, custom HSL tokens, animations
│   ├── jsconfig.json           # Path alias: @ → src/
│   ├── postcss.config.js
│   └── components.json         # Shadcn/UI config (new-york style, neutral)
│
├── backend/
│   ├── server.py               # FastAPI app — all routes, models, DB logic
│   └── requirements.txt        # Python dependencies
│
├── tests/                      # pytest test directory (currently minimal)
│   └── __init__.py
├── test_reports/               # pytest output artifacts
├── backend_test.py             # Integration test suite (HTTP, uses requests)
├── contracts.md                # API contract specification (source of truth)
├── memory/                     # Agent memory store (do not modify)
├── .emergent/                  # Emergent framework metadata (do not modify)
└── README.md
```

---

## Technology Stack

### Frontend

| Category | Library / Tool | Version |
|---|---|---|
| Framework | React | 19.0.0 |
| Build | Create React App + Craco | 7.1.0 |
| Styling | Tailwind CSS | 3.4.17 |
| Components | Shadcn/UI (New York style) + Radix UI | various |
| Icons | Lucide React | 0.507.0 |
| Animations | Framer Motion | 12.34.0 |
| Routing | React Router DOM | 7.5.1 |
| Forms | React Hook Form + Zod | 7.56.2 / 3.24.4 |
| HTTP | Axios | 1.8.4 |
| Charts | Recharts | 3.6.0 |
| Toast | Sonner | 2.0.3 |
| Package manager | Yarn | 1.22.22+ |

### Backend

| Category | Library | Version |
|---|---|---|
| Framework | FastAPI | 0.110.1 |
| Server | Uvicorn | 0.25.0 |
| Database driver | Motor (async MongoDB) | 3.3.1 |
| Validation | Pydantic v2 | 2.6.4 |
| Auth | PyJWT, bcrypt, passlib | latest |
| Cloud storage | boto3 (AWS S3) | 1.34.129+ |
| Testing | pytest | 8.0.0 |
| Linting | black, isort, flake8, mypy | latest |

---

## Environment Variables

### Backend (`.env` file in project root or `backend/`)

```
MONGO_URL=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/
DB_NAME=pixel_craft
```

### Frontend (`.env` in `frontend/`)

```
REACT_APP_BACKEND_URL=http://localhost:8000
REACT_APP_ENV=development
```

The `REACT_APP_BACKEND_URL` value is consumed in `frontend/src/api/index.js` as the Axios base URL.

---

## Development Workflow

### Start the backend

```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --port 8000
```

On first startup, `server.py` auto-seeds MongoDB with mock data if collections are empty.

### Start the frontend

```bash
cd frontend
yarn install
yarn start          # Dev server at http://localhost:3000
```

### Build for production

```bash
cd frontend
yarn build          # Output: frontend/build/
```

---

## API Reference

All endpoints are prefixed with `/api`. CORS is open to all origins in development.

| Method | Path | Description |
|---|---|---|
| GET | `/api/` | Health check |
| GET | `/api/profile` | Fetch artist profile |
| GET | `/api/projects` | List all projects (sorted by `order`) |
| GET | `/api/skills` | List all skills |
| GET | `/api/testimonials` | List testimonials |
| GET | `/api/services` | List services offered |
| GET | `/api/contact` | List all contact messages (admin use) |
| POST | `/api/contact` | Submit a contact form message |

Refer to `contracts.md` for full data models and field-level documentation.

### Axios client

All API calls in the frontend go through `frontend/src/api/index.js`. Add new API functions there — do not use `fetch` or create separate Axios instances.

---

## Database Collections

MongoDB database name: `pixel_craft`

| Collection | Description |
|---|---|
| `profile` | Single document — artist bio, avatar, social links, stats |
| `projects` | Portfolio items with category, image URL, tags, and sort order |
| `skills` | Skills grouped by category (Core / Tools / Design), with proficiency % |
| `testimonials` | Client reviews with name, role, rating, and text |
| `services` | Services offered (art direction, animation, branding, world design) |
| `contact_messages` | Inbound messages from the contact form |

All documents use UUID strings as `id` fields. Pydantic models in `server.py` use `ConfigDict(extra="ignore")`.

---

## Code Conventions

### Frontend

- **Path alias**: Use `@/` to import from `src/`. Example: `import { cn } from "@/lib/utils"`.
- **Styling**: Use Tailwind utility classes. Combine with `cn()` from `@/lib/utils` for conditional/merged classes.
- **Components**: Page sections live in `src/components/`. Shadcn/UI primitives live in `src/components/ui/` — regenerate with the Shadcn CLI rather than editing by hand.
- **Forms**: Use `react-hook-form` with `zod` resolvers for all user-facing forms.
- **Toasts**: Use `sonner` (`toast.success()`, `toast.error()`, etc.) for notifications.
- **No default exports for utilities**: `lib/utils.js` and `api/index.js` use named exports.

### Backend

- **All route logic in `server.py`**: For a project this size, keep routes, models, and DB access in one file unless complexity demands splitting.
- **Async throughout**: All database calls use `await`. Do not use synchronous PyMongo.
- **Pydantic v2**: Use `model_config = ConfigDict(...)` (not the old `class Config`).
- **UUIDs**: Generate IDs with `str(uuid.uuid4())` at creation time.
- **Auto-seeding**: The `seed_database()` function runs at startup. Add new seed data there when adding new collections.
- **Formatting**: Run `black` and `isort` before committing Python changes.

### General

- Keep frontend and backend in sync with `contracts.md` — update the contract when adding or modifying endpoints.
- Environment-specific values always go in `.env` files, never hardcoded.

---

## Testing

### Backend integration tests

```bash
# From project root
python backend_test.py
```

`backend_test.py` sends HTTP requests against a running backend. It tests all GET endpoints and the POST `/api/contact` endpoint, verifying status codes and required fields.

### pytest (unit tests)

```bash
cd tests
pytest
```

Test reports are written to `test_reports/pytest/`.

### Frontend tests

```bash
cd frontend
yarn test
```

Uses Jest (via CRA). No custom test files exist yet — add them alongside components in `src/`.

---

## Fonts

Loaded from Google Fonts in `index.css`:

- **Press Start 2P** — pixel art display font (headings, decorative text)
- **Inter** — body text
- **JetBrains Mono** — monospace / code

---

## Key Files to Know

| File | Purpose |
|---|---|
| `backend/server.py` | Entire backend: FastAPI app, Pydantic models, MongoDB logic, all routes |
| `frontend/src/api/index.js` | Single source of truth for all frontend → backend HTTP calls |
| `frontend/src/components/ui/` | Shadcn/UI primitives — generated, do not hand-edit |
| `frontend/tailwind.config.js` | Design tokens (colors as HSL variables, dark mode, custom animations) |
| `frontend/craco.config.js` | Webpack aliases, ESLint overrides, conditional plugins |
| `contracts.md` | API contract — keep this in sync with `server.py` |
| `backend_test.py` | Integration test suite |

---

## What Not to Touch

- `memory/` — agent memory store, managed automatically
- `.emergent/` — Emergent framework config, do not edit
- `frontend/src/components/ui/` — Shadcn/UI auto-generated components; use the Shadcn CLI to add/update
- `frontend/plugins/` — custom webpack plugins for the dev environment; do not modify unless debugging the build system
