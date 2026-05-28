/**
 * Formatea la fecha para expresarla en forma relativa a la fecha actual
 *
 * @param {string} dateString : Fecha a formatear
 * @returns Fecha formateada en string, según el tiempo de diferencia con
 * la fecha actual, puede devolver:
 *  - X year(s) ago
 *  - X month(s) ago
 *  - X day(s) ago
 *  - X hour(s) ago
 *  - X minute(s) ago
 *  - A few seconds ago
 */
export function formatRelativeDate(dateString) {
  const date = new Date(dateString)
  const now = new Date()

  let diffInSeconds = (now - date) / 1000

  const years = Math.round(diffInSeconds / 31536000)
  if (years >= 1) return `${years} ${years === 1 ? 'year' : 'years'} ago`

  const months = Math.round(diffInSeconds / 2592000)
  if (months >= 1) return `${months} ${months === 1 ? 'month' : 'months'} ago`

  const days = Math.round(diffInSeconds / 86400)
  if (days >= 1) return `${days} ${days === 1 ? 'day' : 'days'} ago`

  const hours = Math.round(diffInSeconds / 3600)
  if (hours >= 1) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`

  const minutes = Math.round(diffInSeconds / 60)
  if (minutes >= 1)
    return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`

  return 'A few seconds ago'
}
