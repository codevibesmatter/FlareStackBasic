# Project Instructions for Claude Code

## Session Planning & Tracking

Claude should maintain session documentation in `sessions/YYYY-MM-DD/session-N/`:
- **plan.md**: Track goals, progress, and next steps
- **work-log.md**: Log activities and decisions
- **session-summary.md**: Summarize accomplishments (auto-generated on Stop)

### Session Configuration
- **Session Port**: [AUTO-ASSIGNED] (note the port when starting dev server to avoid conflicts)

### Working Guidelines
1. Update plan.md when starting new tasks
2. Mark goals with ✅ when completed
3. Add discovered tasks as new goals
4. Commit code after logical chunks of work

## Project Configuration

### Package Manager
- [ ] npm
- [ ] yarn
- [x] pnpm
- [ ] pip
- [ ] cargo
- [ ] other: ___________

### Framework & Stack
- **Frontend**: React + Vite + Shadcn UI + TanStack Router
- **Backend**: Cloudflare Workers (single worker setup)
- **Database**: Cloudflare D1 (SQLite)
- **Auth**: Clerk (from shadcn-admin template)
- **Deployment**: Cloudflare Workers

### Development Commands
```bash
# Install dependencies
pnpm install

# Run development server (single worker)
pnpm dev

# Run tests
pnpm test

# Build for production
pnpm build

# Lint and format
pnpm lint
pnpm format

# Type checking
pnpm type-check

# Database operations
pnpm db:generate    # Generate Drizzle migrations
pnpm db:migrate     # Apply migrations to D1
pnpm db:studio      # Open Drizzle Studio

# Deploy to Cloudflare
pnpm deploy
```

### Ports & Services
- **Single Worker Dev Server**: http://localhost:5173
- **Frontend & Backend**: Unified in single Cloudflare Worker
- **Database**: Cloudflare D1 (managed)
- **Other services**: Cloudflare KV, R2 (if needed)

## Testing Strategy

### Test Structure
```
tests/
├── unit/        # Unit tests
├── integration/ # Integration tests
├── e2e/         # End-to-end tests
└── fixtures/    # Test data
```

### Testing Commands
- **Unit tests**: `[COMMAND]`
- **Integration tests**: `[COMMAND]`
- **E2E tests**: `[COMMAND]`
- **Coverage**: `[COMMAND]`

**Note**: Use Playwright MCP tools for E2E browser testing on verified ports

## Authentication & Security

### Auth Implementation
- **Method**: [x] JWT [ ] Session [x] OAuth [ ] Other: Email/Password
- **Provider**: [x] Custom (better-auth-cloudflare) [ ] Auth0 [ ] Clerk [ ] Supabase [ ] Firebase
- **MFA**: [ ] Enabled [x] Optional [ ] Not implemented

### Security Checklist
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] CSRF tokens
- [ ] Rate limiting
- [ ] Secure headers
- [ ] Environment variables for secrets

## API Structure

### REST Endpoints
```
GET    /api/[resource]      # List
GET    /api/[resource]/:id  # Get one
POST   /api/[resource]      # Create
PUT    /api/[resource]/:id  # Update
DELETE /api/[resource]/:id  # Delete

# Served from single Cloudflare Worker
# Frontend routes handled by TanStack Router
```

### Response Format
```json
{
  "success": true,
  "data": {},
  "error": null,
  "metadata": {}
}
```

## Database Schema

### Tables/Collections
```sql
-- Cloudflare D1 Schema (SQLite)
-- Will be defined based on admin dashboard requirements
```

### Migrations
- **Tool**: Cloudflare D1 migrations
- **Location**: migrations/
- **Command**: wrangler d1 migrations apply

## Environment Variables

### Required Variables
```env
# Development
NODE_ENV=development
# No Cloudflare credentials needed - using wrangler CLI auth

# better-auth configuration in src/auth/index.ts
# Database bindings configured in wrangler.toml
```

### Setup Instructions
1. Copy `.env.example` to `.env`
2. Fill in required values
3. Never commit `.env` files

## Code Style & Conventions

### Naming Conventions
- **Files**: `kebab-case.ts`
- **Components**: `PascalCase.tsx`
- **Functions**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **CSS Classes**: `kebab-case`

### File Organization
```
src/
├── components/   # Shadcn UI components
├── pages/        # TanStack Router pages
├── lib/          # Utilities
├── hooks/        # Custom hooks
├── types/        # TypeScript types
├── styles/       # Global styles (Tailwind)
├── auth/         # better-auth configuration
├── db/           # Drizzle ORM schema
├── worker/       # Cloudflare Worker handlers
└── routes/       # TanStack Router routes
```

### Git Configuration
- **Current Branch**: HEAD
- **Main Branch**: 

### Git Commit Format
```
[type]: brief description

Types: feat, fix, docs, style, refactor, test, chore
```

## Deployment

### Deployment Platform
- [ ] Vercel
- [ ] Netlify
- [ ] AWS
- [ ] Heroku
- [ ] Railway
- [x] Other: Cloudflare Workers

### CI/CD Pipeline
- [ ] GitHub Actions
- [ ] GitLab CI
- [ ] CircleCI
- [ ] Jenkins
- [ ] Other: _____________

### Production Checklist
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] SSL certificates active
- [ ] Monitoring setup
- [ ] Error tracking enabled
- [ ] Backups configured

## Monitoring & Logging

### Error Tracking
- **Service**: [ ] Sentry [ ] Bugsnag [ ] Rollbar [ ] Custom
- **DSN**: _____________

### Analytics
- **Service**: [ ] GA4 [ ] Posthog [ ] Mixpanel [ ] Plausible
- **ID**: _____________

### Logging
- **Level**: [ ] Debug [ ] Info [ ] Warn [ ] Error
- **Destination**: [ ] Console [ ] File [ ] Cloud service

## Performance Requirements

### Load Time Targets
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Largest Contentful Paint**: < 2.5s

### Optimization Checklist
- [ ] Code splitting implemented
- [ ] Images optimized
- [ ] Lazy loading enabled
- [ ] Caching strategy defined
- [ ] Database queries optimized

## Documentation

### Required Documentation
- [ ] README.md with setup instructions
- [ ] API documentation
- [ ] Architecture decisions (ADRs)
- [ ] Deployment guide
- [ ] Contributing guidelines

## Project-Specific Instructions

### Cloudflare Workers Vite Plugin Setup
- Use single worker configuration for both frontend and backend
- Leverage workerd runtime for local development
- Frontend built with React + Shadcn UI template
- Backend API handlers in the same worker
- Hot module replacement enabled for React components

### Shadcn Admin Template Integration
- Based on https://github.com/satnaing/shadcn-admin
- Includes light/dark mode, responsive design
- Uses TanStack Router for client-side routing
- Clerk authentication replaced with better-auth-cloudflare
- Lucide and Tabler icons available

### Authentication Setup
- better-auth-cloudflare: https://github.com/zpg6/better-auth-cloudflare
- Email/password authentication with rate limiting
- Drizzle ORM for database interactions
- Native Cloudflare D1 support
- IP tracking and geolocation features
- Optional KV storage for session caching

### Development Workflow
1. Single `pnpm dev` command starts unified dev server
2. Vite plugin handles both React HMR and Worker runtime
3. API routes defined alongside frontend code
4. D1 database accessible via Worker bindings

---

*This CLAUDE.md file helps Claude Code understand your project structure and requirements. Update sections as your project evolves.*