# Simple Login Website (Node.js + Express + MySQL)

A minimal, secure login/registration system.

## Features
- Register and log in with username/email/password
- Passwords hashed with bcrypt (never stored in plain text)
- Session-based auth using `express-session`
- Session regenerated on login (prevents session fixation)
- Parameterized SQL queries (prevents SQL injection)
- Protected dashboard route

## Setup

1. **Install dependencies**
   ```
   npm install
   ```

2. **Create the database**
   Run the SQL in `schema.sql` against your MySQL server:
   ```
   mysql -u root -p < schema.sql
   ```

3. **Configure environment**
   Copy `.env.example` to `.env` and fill in your real MySQL credentials and a random session secret:
   ```
   cp .env.example .env
   ```
   Generate a strong session secret, e.g.:
   ```
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

4. **Run the server**
   ```
   npm start
   ```
   Visit http://localhost:3000

## Notes on production use
- Set `cookie.secure: true` in `server.js` once you're serving over HTTPS.
- For production traffic, swap the default in-memory session store for
  `connect-redis` or `express-mysql-session` so sessions survive restarts
  and scale across multiple server instances.
- Consider adding rate limiting (e.g. `express-rate-limit`) on `/login` to
  slow down brute-force attempts.
