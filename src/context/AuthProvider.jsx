import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { useEffect, useState } from 'react'
import { auth, googleProvider } from '../firebase.js'
import { isAllowedEmail } from '../utils/email.js'
import { AuthContext } from './AuthContext.js'

// Firebase user theke shudhu dorkari data nei (password/token kothao save kori na)
const toUser = (u) =>
  u && {
    uid: u.uid,
    name: u.displayName,
    email: u.email,
    emailVerified: u.emailVerified,
  }

const domainError = () =>
  Object.assign(new Error('Invalid email domain'), { code: 'app/invalid-domain' })

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(auth))

  useEffect(() => {
    if (!auth) return
    // Page refresh korleo Firebase login state mone rakhe (IndexedDB e)
    return onAuthStateChanged(auth, async (currentUser) => {
      // Je account ac.bd na (jemon Google diye gmail), take sathe sathe sign out
      if (currentUser && !isAllowedEmail(currentUser.email)) {
        await signOut(auth)
        return
      }
      setUser(toUser(currentUser))
      setLoading(false)
    })
  }, [])

  const register = async (name, email, password) => {
    if (!isAllowedEmail(email)) throw domainError()
    const result = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(result.user, { displayName: name })
    await sendEmailVerification(result.user)
    // updateProfile onAuthStateChanged trigger kore na, tai nijei update kori
    setUser(toUser(result.user))
  }

  const login = async (email, password) => {
    if (!isAllowedEmail(email)) throw domainError()
    await signInWithEmailAndPassword(auth, email, password)
  }

  // Google login: same domain rule. Domain na mille onAuthStateChanged sign out kore dey,
  // ar ekhane error dekhai.
  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider)
    if (!isAllowedEmail(result.user.email)) throw domainError()
  }

  const resendVerification = () => sendEmailVerification(auth.currentUser)

  // Verify link e click korar por: user reload kore token refresh kori,
  // noile Firestore rules ager (unverified) token dekhbe.
  const refreshUser = async () => {
    await auth.currentUser.reload()
    await auth.currentUser.getIdToken(true)
    setUser(toUser(auth.currentUser))
    return auth.currentUser.emailVerified
  }

  const logout = () => signOut(auth)

  const value = {
    user,
    loading,
    register,
    login,
    loginWithGoogle,
    resendVerification,
    refreshUser,
    logout,
  }

  return <AuthContext value={value}>{children}</AuthContext>
}
