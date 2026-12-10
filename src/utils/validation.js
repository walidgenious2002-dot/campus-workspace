import { ALLOWED_DOMAIN, isAllowedEmail } from './email.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const checkEmail = (email) => {
  if (!email.trim()) return 'Email is required'
  if (!EMAIL_PATTERN.test(email.trim())) return 'Enter a valid email address'
  if (!isAllowedEmail(email)) return `Only @${ALLOWED_DOMAIN} email addresses are allowed`
}

// Je field e error nei, seta result theke bad dei
const clean = (errors) =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message))

export const validateLogin = ({ email, password }) =>
  clean({
    email: checkEmail(email),
    password: !password && 'Password is required',
  })

export const validateRegister = ({ name, email, password, confirmPassword }) => {
  const errors = { email: checkEmail(email) }

  if (!name.trim()) errors.name = 'Name is required'
  else if (name.trim().length < 3) errors.name = 'Name must be at least 3 characters'

  if (!password) errors.password = 'Password is required'
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters'
  else if (!/[A-Za-z]/.test(password) || !/\d/.test(password))
    errors.password = 'Use at least one letter and one number'

  if (!confirmPassword) errors.confirmPassword = 'Please confirm your password'
  else if (confirmPassword !== password) errors.confirmPassword = 'Passwords do not match'

  return clean(errors)
}

export const NOTE_LIMITS = { title: 80, content: 2000 }

export const validateNote = ({ title, content }) =>
  clean({
    title: !title.trim()
      ? 'Title is required'
      : title.trim().length > NOTE_LIMITS.title
        ? `Title must be ${NOTE_LIMITS.title} characters or fewer`
        : undefined,
    content: !content.trim()
      ? 'Content is required'
      : content.trim().length > NOTE_LIMITS.content
        ? `Content must be ${NOTE_LIMITS.content} characters or fewer`
        : undefined,
  })
