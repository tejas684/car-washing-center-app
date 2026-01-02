# SparkleWash - Car Washing Center App

## Project Structure

This project has TWO options:

### Option 1: Full Next.js App (Frontend + Backend together)
- `app/` - Frontend pages + API routes
- `components/` - UI components
- `lib/` - Shared utilities

### Option 2: Standalone Backend (for MySQL)
- `backend-standalone/` - Separate Express.js backend
- Use this if you want to run backend separately with MySQL

---

## Demo Credentials

**Customer:**
- Email: rahul@example.com
- Password: user123

**Admin:**
- Email: admin@sparklewash.com
- Password: admin123

---

## Running Standalone Backend

```bash
cd backend-standalone
npm install
# Configure .env with MySQL credentials
npm start
```

Then update frontend API calls to point to `http://localhost:5000`
