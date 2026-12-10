import { ALLOWED_DOMAIN } from './email.js'

const MESSAGES = {
  'app/invalid-domain': `Only @${ALLOWED_DOMAIN} email addresses are allowed.`,
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/user-not-found': 'Incorrect email or password.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Password is too weak.',
  'auth/too-many-requests': 'Too many attempts. Please wait a few minutes and try again.',
  'auth/network-request-failed': 'Network error. Check your internet connection.',
  'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
  'auth/cancelled-popup-request': 'Google sign-in was cancelled.',
  'auth/popup-blocked': 'Your browser blocked the popup. Allow popups and try again.',
  'auth/unauthorized-domain': 'This domain is not authorized in Firebase Authentication settings.',
  'auth/operation-not-allowed': 'This sign-in method is not enabled in Firebase Console.',
  'permission-denied': 'Permission denied. Your email must be verified and match the Firestore rules.',
  'auth/api-key-not-valid.-please-pass-a-valid-api-key.':
    'Invalid Firebase API key. Check your .env file.',
}

export const getAuthError = (error) =>
  MESSAGES[error?.code] ?? 'Something went wrong. Please try again.'
