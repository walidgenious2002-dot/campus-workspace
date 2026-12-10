# Campus Workspace

A dark, animated React single-page app where verified university students keep private cloud notes.
Students register with an **@ac.bd** email, confirm it through a verification link, and then manage their own
notes (create, list, edit, delete) stored in Firebase Firestore. Built for MP5-MP6, *Campus Workspace: React SPA,
Authentication and Cloud Notes*.

- Live app: `https://YOUR-APP.vercel.app` (replace after deployment)
- GitHub: `https://github.com/YOUR-USERNAME/campus-workspace` (replace after pushing)

## Features

- React Router SPA with a shared layout, active-page indication in the navigation (spotlight beam), responsive design.
- Public routes: `/` (home), `/login`, `/register`. Protected routes: `/dashboard`, `/notes`. Unknown URLs show a not-found page (`*`).
- Firebase Authentication: email/password registration and login, **email verification is compulsory**, optional Google sign-in.
- Institutional email rule: only addresses ending in `@ac.bd` are accepted, including subdomains such as `yourid@ugrad.iiuc.ac.bd`.
  The rule is checked in the form, again after Google sign-in, and finally in the Firestore Security Rules.
- Unverified users cannot enter the workspace. After registering they see a "Verify your email" panel with *Resend email* and *I have verified my email* buttons.
- Auth state survives a page refresh. The navigation shows the signed-in email and a working **Sign out** button.
- Notes CRUD in a single Firestore collection `notes`. Each user can only read and change their own notes.
- Dashboard with summary cards (total notes, notes this week, words written, latest note) and recent notes.
- Animated UI: a robot brings a key and unlocks the login card, spotlight-beam navigation, animated note cards
  (entrance, hover tilt and glow, blur-out on delete), animated counters, page transitions. Animations are skipped when the
  device uses "reduce motion".
- No passwords or tokens are saved by the app code in Firestore or localStorage. Firebase manages its own session.

## Tech stack

Vite, React 19, React Router, Tailwind CSS v4, shadcn/ui (Button, Card, Input, Label, Textarea, Dialog, Alert, Badge),
Motion (Framer Motion) for animation, lucide-react icons, Firebase Web SDK (Auth + Firestore).

## Project structure

```
src/
  components/      reusable parts: Navbar, PageHeading, SummaryCard, NoteForm, NoteItem, VerifyPanel, RobotIntro ...
    ui/            shadcn/ui components
  context/         AuthProvider (Firebase auth state, register, login, Google, verification)
  hooks/           useAuth, useForm (controlled inputs + validation), useNotes (Firestore)
  pages/           Home, Login, Register, AuthLayout, Dashboard, Notes, NotFound
  utils/           email rule, validation, error messages, formatting
firestore.rules    Firestore Security Rules to publish
.env.example       environment variable placeholders
```

## Install and run locally

Requirements: Node.js 20 or newer.

```bash
npm install
copy .env.example .env      # Windows (use cp on Mac/Linux)
# open .env and paste your Firebase values (see below)
npm run dev                 # http://localhost:5173
```

Other commands: `npm run build`, `npm run preview`, `npm run lint`.

## Environment variables

Firebase config is read only from environment variables. The real `.env` file is ignored by git and must never be
committed or zipped. Use `.env.example` as the template:

| Variable | Where to find it |
|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase Console, Project settings, Your apps, Web app, `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | same place, `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | same place, `projectId` |
| `VITE_FIREBASE_APP_ID` | same place, `appId` |

If a variable is missing the app shows a "Firebase setup needed" notice instead of crashing.

## Firebase configuration (step by step)

Use a **fresh Firebase project** for this assignment, because the brief asks for exactly one Firestore collection (`notes`)
and the rules below block everything else.

1. Open <https://console.firebase.google.com>, click **Add project**, give it a name, and finish (analytics is not needed).
2. **Build, Authentication, Get started, Sign-in method**: enable **Email/Password**. Enable **Google** too if you want Google sign-in (optional).
3. **Build, Firestore Database, Create database**: choose a location and **Production mode**.
4. **Project settings (gear icon), General, Your apps, Web (`</>`)**: register an app and copy the `firebaseConfig` values into `.env`.
5. **Firestore Database, Rules**: replace everything with the contents of [`firestore.rules`](./firestore.rules) and press **Publish**.
6. **Authentication, Settings, Authorized domains**: add your Vercel domain after deploying (for example `campus-workspace.vercel.app`).

## Firestore data model

Collection `notes` (only collection used):

| Field | Type | Meaning |
|---|---|---|
| `title` | string | note title |
| `content` | string | note body |
| `userId` | string | Firebase Auth UID of the owner |
| `createdAt` | timestamp | server timestamp set on creation |

## Firestore Security Rules

The published rules (also in `firestore.rules`) allow a request only when the user is signed in, has a **verified** email,
the email ends with **@ac.bd** (subdomains allowed) and the note belongs to them:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function verifiedInstitutionalUser() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.lower().matches('.*@([a-z0-9-]+[.])*ac[.]bd');
    }

    function validNote(data) {
      return data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
        && data.title is string && data.title.size() > 0 && data.title.size() <= 100
        && data.content is string && data.content.size() > 0 && data.content.size() <= 3000
        && data.userId is string
        && data.createdAt is timestamp;
    }

    match /notes/{noteId} {
      allow read: if verifiedInstitutionalUser()
        && resource.data.userId == request.auth.uid;

      allow create: if verifiedInstitutionalUser()
        && validNote(request.resource.data)
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.createdAt == request.time;

      allow update: if verifiedInstitutionalUser()
        && resource.data.userId == request.auth.uid
        && validNote(request.resource.data)
        && request.resource.data.userId == resource.data.userId
        && request.resource.data.createdAt == resource.data.createdAt;

      allow delete: if verifiedInstitutionalUser()
        && resource.data.userId == request.auth.uid;
    }

    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

After a user clicks the verification link, the app calls `reload()` and `getIdToken(true)` so Firestore sees the fresh
`email_verified: true` token claim.

## Deployment (Vercel)

1. Push the project to GitHub (the `.gitignore` already excludes `.env` and `node_modules`).
2. On <https://vercel.com/new> import the repository. The framework preset is **Vite**.
3. Add the four `VITE_FIREBASE_*` variables under **Environment Variables** and click **Deploy**.
4. Add the Vercel domain to Firebase **Authentication, Settings, Authorized domains**.
5. `vercel.json` rewrites every path to `index.html`, so refreshing `/dashboard` or `/notes` works.
6. After changing environment variables, redeploy.

## Test checklist for the deployed app

- [ ] Register with an `@ac.bd` address and receive the verification email
- [ ] `gmail.com` or `x@evilac.bd` is rejected
- [ ] Unverified user cannot open `/dashboard` or `/notes`
- [ ] After clicking the link, "I have verified my email" opens the dashboard
- [ ] Refresh keeps the user signed in
- [ ] Create, edit and delete a note; the dashboard counts update
- [ ] Sign out returns to the public pages and protected URLs redirect to `/login`
