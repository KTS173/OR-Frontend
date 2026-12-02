const departmentPaths = ['/my-follow-ups', '/calendar', '/history', '/notifications']

export function sidebarPathsForRole(role) {
  const normalized = String(role || '').trim().toUpperCase()
  if (normalized === 'OPD') return ['/opd-queue', ...departmentPaths]
  if (normalized === 'IPD') return ['/ipd-queue', ...departmentPaths]
  if (['OR', 'IC', 'ADMIN'].includes(normalized)) return null
  return []
}

export function loginLandingPath(role) {
  const normalized = String(role || '').trim().toUpperCase()
  return normalized === 'OPD' ? '/opd-queue' : normalized === 'IPD' ? '/ipd-queue' : '/dashboard'
}
