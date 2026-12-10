// Note er date ar word count er helper
export const formatDate = (date) =>
  date
    ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(date)
    : 'Just now'

export const wordCount = (text = '') => text.trim().split(/\s+/).filter(Boolean).length

export const initialOf = (user) => (user?.name || user?.email || '?').trim().charAt(0).toUpperCase()
