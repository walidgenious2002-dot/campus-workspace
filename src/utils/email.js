// Institutional email rule: shudhu ac.bd domain.
// student@ac.bd ar student@iiuc.ac.bd / yourid@ugrad.iiuc.ac.bd cholbe,
// kintu x@evilac.bd ba x@gmail.com cholbe na.
export const ALLOWED_DOMAIN = 'ac.bd'

export const isAllowedEmail = (email = '') => {
  const domain = email.trim().toLowerCase().split('@')[1]
  if (!domain) return false
  return domain === ALLOWED_DOMAIN || domain.endsWith(`.${ALLOWED_DOMAIN}`)
}
