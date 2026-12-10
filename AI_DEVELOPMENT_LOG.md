# AI-Assisted Development Log

Student: C253078 (individual project). Course project: MP5-MP6 Campus Workspace.



## 1. Task understanding

I had to build a Vite + React single-page app with React Router (`/`, `/login`, `/register`, `/dashboard`, `/notes`, `*`),
Firebase email/password authentication restricted to `@ac.bd` addresses with compulsory email verification, and private
notes stored in one Firestore collection named `notes` (`title`, `content`, `userId`, `createdAt`). Access had to be
protected in the interface and in published Firestore Security Rules. Firebase settings must come from environment
variables, at least three shadcn/ui components were required, and the app had to be deployed and tested.

## 2. AI assistance used

- An AI assistant (Claude) helped me plan the structure, write the first version of the React components, the auth
  provider, the Firestore hook and the security rules, and explained Firebase concepts.
- It also generated the animation code (robot intro, spotlight navigation, note card effects) after I chose the neon
  dark theme and the animation ideas from my reference videos.
- It ran the app against the Firebase Auth emulator with automated browser tests and reported the failures.
- I reviewed the code, ran it, set up my own Firebase project and deployment, and I can explain the main files:
  `AuthProvider.jsx` (auth flow), `RouteGuards.jsx` (protected and public routes), `useNotes.js` (Firestore), `firestore.rules`.

## 3. Implementation decisions

- **Domain rule in three places**: the form validation (`utils/email.js`), a check after Google sign-in, and the Firestore
  rules. The UI check is only for user experience, the rules are the real protection.
- **Subdomains**: the check accepts `ac.bd` and any `*.ac.bd`, because my own mail is `yourid@ugrad.iiuc.ac.bd`. A plain
  `endsWith('ac.bd')` would wrongly accept `x@evilac.bd`, so I compare the whole domain or `.ac.bd`.
- **Verification flow**: after registering the user stays signed in but sees a verify panel. Protected routes require
  `emailVerified`. After the link is clicked, `reload()` and `getIdToken(true)` refresh the token so Firestore rules see `email_verified`.
- **Notes query**: `where('userId', '==', uid)` and sorting by `createdAt` in JavaScript, which avoids creating a Firestore composite index.
- **Edits cannot change ownership**: update rules require `userId` and `createdAt` to stay the same.
- **Session**: I rely on Firebase's own persistence for refresh. I never store passwords or tokens in localStorage or Firestore.
- **Separate Firebase project** so that only the `notes` collection exists.
- **Animation**: Motion (Framer Motion) with a reduced-motion fallback so the intro does not block users.

## 4. Testing performed

- Automated browser tests (Playwright) against the Firebase Auth emulator: gmail and `evilac.bd` rejected, `ugrad.iiuc.ac.bd`
  accepted, unverified user blocked from `/dashboard`, verification link flow, refresh keeps session, wrong password
  message, create/edit/delete/search notes, dashboard counts, 404 page, sign out, protected redirects, mobile layout without horizontal scroll.
  Firestore was replaced by an in-memory stand-in in that test, so the **security rules still have to be checked on the real project**.
- `npm run lint` and `npm run build` pass.
- Deployed app test (fill in after deployment): registration, verification email, login, refresh, note CRUD, sign out.
 - Deployed app test: 10 Dec 2026. Registration, verification email, login, page refresh, note create/edit/delete and sign-out all worked on https://campus-workspace-app.vercel.app

## 5. One error investigated and fixed

**Problem:** after registering, the verification email never arrived, and the app kept saying "Your email is not verified yet".

**Investigation:** the app and Firebase Authentication both showed the account existed, so the email service was working.
When I tried to sign in to my university mail, Google showed my real address as `yourid@ugrad.iiuc.ac.bd`. I had registered
with `c253078@iiuc.ac.bd` (missing `ugrad.`), so the link was sent to an address that does not exist.

**Fix:** I registered again with the correct address. The domain rule already accepts subdomains, so no code change was needed,
but I changed the placeholder text in the forms to the full `ugrad.iiuc.ac.bd` format to avoid the same mistake.

**Lesson:** an authentication flow can look broken when the input is wrong, so check the data first, then the code.

## 6. Personal reflection

I enjoyed building this project. It was a new challenge, and I learned a lot step by step while adding animations and exploring new ideas.I learned that logging in and being allowed to read data are two different things: the interface can hide pages, but Firestore Security Rules are what really protect each user's notes. I also learned to keep Firebase keys in environment variables instead of GitHub, and that a deployed domain must be added to Firebase Authorized domains. In the future I would add password reset and note sharing.