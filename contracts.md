# API Contracts — Pixel_Craft Portfolio

## Collections & Models

### 1. `profile` (single document)
```json
{
  "id": "uuid",
  "name": "PIXEL_CRAFT",
  "tagline": "string",
  "role": "string",
  "email": "string",
  "location": "string",
  "bio": "string",
  "longBio": "string",
  "stats": { "projectsCompleted": 120, "clientsWorldwide": 45, "yearsExperience": 8, "awardsWon": 12 },
  "socialLinks": { "twitter": "url", "github": "url", "dribbble": "url", "instagram": "url" }
}
```

### 2. `projects`
```json
{
  "id": "uuid",
  "title": "string",
  "description": "string",
  "categories": ["string"],
  "bgColor": "#hex",
  "textColor": "#hex",
  "image": "url",
  "year": "string",
  "featured": false,
  "order": 0
}
```

### 3. `skills`
```json
{ "id": "uuid", "name": "string", "level": 98, "category": "Core|Tools|Design" }
```

### 4. `testimonials`
```json
{ "id": "uuid", "name": "string", "role": "string", "text": "string", "avatar": "string" }
```

### 5. `services`
```json
{ "id": "uuid", "title": "string", "description": "string", "color": "#hex" }
```

### 6. `contact_messages`
```json
{ "id": "uuid", "name": "string", "email": "string", "projectType": "string", "message": "string", "createdAt": "datetime" }
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/profile` | Get profile data |
| GET | `/api/projects` | Get all projects |
| GET | `/api/skills` | Get all skills |
| GET | `/api/testimonials` | Get all testimonials |
| GET | `/api/services` | Get all services |
| POST | `/api/contact` | Submit contact form |

## Seed Strategy
- On app startup, check if collections are empty. If so, seed with mock data.
- This ensures first visit shows complete portfolio.

## Frontend Integration
- Replace mock imports with API calls using axios + `REACT_APP_BACKEND_URL`
- Create `/src/api/index.js` with all API functions
- Components call API on mount, fallback to empty state with loading spinners
- Contact form POST replaces the mock `setTimeout`

## Mocked Data to Replace
- `profileData` → `GET /api/profile`
- `projects` → `GET /api/projects`
- `skills` → `GET /api/skills`
- `testimonials` → `GET /api/testimonials`
- `services` → `GET /api/services`
- Contact form submit → `POST /api/contact`
