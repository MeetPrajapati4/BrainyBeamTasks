# AirVault — Week 1 (MERN)

The requested implementation is in `airvault-week1/`. Existing root applications are historical repository content and are not used by this implementation.

## Run locally

Requires Node.js 22.12+.

```powershell
cd airvault-week1
npm ci
npm run setup
npm run mongo
```

Keep MongoDB running. In another terminal in the same directory:

```powershell
npm run dev
```

Open http://localhost:5173. API: http://127.0.0.1:4000/api/health.

`npm run mongo` downloads MongoDB Community 7.0.14 on first use and runs a real local mongod process with persistent WiredTiger data under `.mongo-data`. This is a development launcher, not a Windows service. Internet is required for the initial binary download. Stop with Ctrl+C. An existing MongoDB installation can instead use the URI in `.env`.

## Included scope

React public website, user panel, role-protected web admin, shared Header/Footer/Button/Input/Modal components, Bootstrap styling and Context API state. Express, MongoDB/Mongoose User model, CORS allowlist, API and authentication rate limits, register/login, hashed passwords, one-hour JWTs, protected profile/admin endpoints and database-aware health check.

Tokens are kept in memory; refreshing signs out. Registration always creates a user role. To create an administrator, register an account and run `npm run admin -- email@example.com` locally, then sign in again. No default passwords or secrets are committed.

Endpoints: POST `/api/auth/register` (name, email, password), POST `/api/auth/login` (email, password), GET `/api/me`, GET `/api/admin`, GET `/api/health`. Protected requests require `Authorization: Bearer <token>`. Invalid credentials return 401, unauthorized admin access 403, duplicate registration 409 and invalid input 400.

Verification: `npm run build` and `npm test` (requires local MongoDB). Tests use a separate database and remove only their own test users. Production hosting, trade verification, products, orders, pricing, mobile apps and shipping are outside Week 1.


User sign-in: http://localhost:5173/login. Administrator sign-in: http://localhost:5173/admin. Admin dashboard: /admin/dashboard. User login rejects admin accounts, and POST /api/auth/admin-login accepts only administrator accounts. Admin accounts are still provisioned with the local admin command; there is no public admin registration.
