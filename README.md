# Medicine Reminder Application (MERN)

A learning/demo MERN application with user registration, login, private medicine CRUD, and an in-app reminder dashboard.

## Stack
- React + Vite + React Router
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication + bcryptjs
- Fetch API

## Requirements
- Node.js 18+ (recommended: current LTS)
- MongoDB Atlas account or local MongoDB
- npm

## 1. Configure the backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and fill in your values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/medicine_reminder?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Do not commit `.env` to GitHub.

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

## 2. Configure the frontend

Open a second terminal:

```bash
cd client
npm install
```

Copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start React:

```bash
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## 3. Main API routes

All medicine routes require `Authorization: Bearer <JWT>`.

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| GET | `/api/medicines` | List signed-in user's medicines |
| GET | `/api/medicines/today` | Today's medicines |
| POST | `/api/medicines` | Add medicine |
| GET | `/api/medicines/:id` | Get one medicine |
| PUT | `/api/medicines/:id` | Update medicine |
| PATCH | `/api/medicines/:id/taken` | Mark as taken |
| DELETE | `/api/medicines/:id` | Delete medicine |

## 4. Postman quick test

1. Register using `POST http://localhost:5000/api/auth/register` with JSON:
   ```json
   {"name":"Test User","email":"test@example.com","password":"Password123"}
   ```
2. Login using `POST http://localhost:5000/api/auth/login` with the same JSON.
3. Copy the returned `token`.
4. For medicine endpoints, set `Authorization` → `Bearer Token` and paste the token.
5. Create a medicine:
   ```json
   {
     "medicineName":"Vitamin tablet",
     "dosage":"1 tablet",
     "date":"2026-12-18",
     "time":"23:00",
     "notes":"After food"
   }
   ```

Use a date appropriate to your local calendar when testing.

## 5. Reminder behaviour

- **Taken**: user marked the medicine as taken.
- **Due Now**: scheduled time is within the current minute.
- **Upcoming**: scheduled time is later today.
- **Missed**: scheduled time has passed and status is still Pending.

The dashboard refreshes reminder labels every minute. Reminders are displayed only inside the app; there are no email, SMS, or push notifications.

## 6. AI use disclosure (assignment section)

Example entries — edit these to accurately reflect the AI assistance you used:
- Prompt: "Create a Mongoose User schema with name, email and hashed-password workflow." Checked by reviewing validation, unique email handling, and registration/login tests.
- Prompt: "Help debug an Express API route returning an authorization error." Checked by reproducing the request in Postman and confirming protected routes reject missing/invalid tokens.
- Prompt: "Draft a README for a MERN medicine reminder app." Checked each command and endpoint against the actual project.

## 7. GitHub

From the project root:

```bash
git init
git add .
git commit -m "Build medicine reminder MERN application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/medicine-reminder-app.git
git push -u origin main
```

Replace the remote URL with your own repository URL.

## 8. Deployment notes

- Create a MongoDB Atlas database and allow your deployment host to connect (prefer a restricted IP policy where supported).
- Deploy `server` as a Node web service. Set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, and `NODE_ENV=production`.
- Deploy `client` as a static site. Set `VITE_API_URL` to the deployed backend URL plus `/api`.
- Add the deployed frontend origin to `CLIENT_URL`.
- Redeploy the frontend after changing its `VITE_API_URL`.

## Important limitation

This is an educational project, not a medical product. It does not verify prescriptions, dosage, drug interactions, or treatment schedules. Do not rely on it for real treatment decisions.
