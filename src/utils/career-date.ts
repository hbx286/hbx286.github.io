const monthPattern = /^(\d{4})-(0[1-9]|1[0-2])$/

function parseMonth(value: string): { index: number; label: string } {
  const match = monthPattern.exec(value)
  if (!match) throw new RangeError(`无效的年月：${value}`)

  const year = Number(match[1])
  if (year === 0) throw new RangeError(`无效的年月：${value}`)

  const month = Number(match[2])
  return {
    index: year * 12 + month - 1,
    label: `${year}.${match[2]}`,
  }
}

export function formatCareerPeriod(
  startDate: string,
  endDate?: string,
): string {
  const start = parseMonth(startDate)
  const end = endDate ? parseMonth(endDate) : undefined
  if (end && end.index < start.index) {
    throw new RangeError('结束时间早于开始时间')
  }
  return `${start.label} — ${end?.label ?? '至今'}`
}

export function formatCareerDuration(
  startDate: string,
  endDate?: string,
  now = new Date(),
): string {
  const start = parseMonth(startDate)
  const endIndex = endDate
    ? parseMonth(endDate).index
    : now.getFullYear() * 12 + now.getMonth()
  const totalMonths = endIndex - start.index + 1
  if (totalMonths < 1) throw new RangeError('结束时间早于开始时间')

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  if (years === 0) return `${months}个月`
  return months === 0 ? `${years}年` : `${years}年${months}个月`
}
