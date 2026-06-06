import type { DeadlineStatus, QuickDeadlineOption } from '@/types/note.types'

export function getDeadlineStatus(deadline?: Date): DeadlineStatus {
  if (!deadline) {
    return {
      isOverdue: false,
      isToday: false,
      isTomorrow: false,
      isThisWeek: false,
      remainingDays: 0,
      remainingHours: 0,
      statusText: '',
    }
  }

  const now = new Date()
  const deadlineDate = new Date(deadline)
  
  const nowUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes())
  const deadlineUTC = Date.UTC(deadlineDate.getFullYear(), deadlineDate.getMonth(), deadlineDate.getDate(), deadlineDate.getHours(), deadlineDate.getMinutes())
  
  const diffMs = deadlineUTC - nowUTC
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const thisWeekEnd = new Date(today)
  thisWeekEnd.setDate(thisWeekEnd.getDate() + (7 - today.getDay()))
  thisWeekEnd.setHours(23, 59, 59, 999)

  const deadlineStartOfDay = new Date(deadlineDate)
  deadlineStartOfDay.setHours(0, 0, 0, 0)

  const isOverdue = diffMs < 0
  const isToday = deadlineStartOfDay.getTime() === today.getTime()
  const isTomorrow = deadlineStartOfDay.getTime() === tomorrow.getTime()
  const isThisWeek = deadlineDate <= thisWeekEnd

  let statusText = ''
  if (isOverdue) {
    const overdueDays = Math.abs(diffDays)
    if (overdueDays === 0) {
      statusText = '已逾期'
    } else if (overdueDays === 1) {
      statusText = '逾期1天'
    } else {
      statusText = `逾期${overdueDays}天`
    }
  } else if (isToday) {
    if (diffHours <= 0) {
      statusText = '即将截止'
    } else if (diffHours === 1) {
      statusText = '1小时后截止'
    } else {
      statusText = `${diffHours}小时后截止`
    }
  } else if (isTomorrow) {
    statusText = '明天截止'
  } else if (diffDays === 0) {
    statusText = `${diffHours}小时后截止`
  } else if (diffDays === 1) {
    statusText = '1天后截止'
  } else {
    statusText = `${diffDays}天后截止`
  }

  return {
    isOverdue,
    isToday,
    isTomorrow,
    isThisWeek,
    remainingDays: diffDays,
    remainingHours: diffHours,
    statusText,
  }
}

export function createQuickDeadline(option: QuickDeadlineOption): Date {
  const now = new Date()
  now.setHours(23, 59, 59, 999)

  switch (option) {
    case 'today':
      return now
    case 'tomorrow': {
      const tomorrow = new Date(now)
      tomorrow.setDate(tomorrow.getDate() + 1)
      return tomorrow
    }
    case 'thisWeek': {
      const thisWeekEnd = new Date(now)
      const dayOfWeek = thisWeekEnd.getDay()
      const daysUntilEndOfWeek = dayOfWeek === 0 ? 6 : 7 - dayOfWeek
      thisWeekEnd.setDate(thisWeekEnd.getDate() + daysUntilEndOfWeek)
      return thisWeekEnd
    }
    case 'nextWeek': {
      const nextWeekEnd = new Date(now)
      const dayOfWeek = nextWeekEnd.getDay()
      const daysUntilNextWeekEnd = (dayOfWeek === 0 ? 6 : 7 - dayOfWeek) + 7
      nextWeekEnd.setDate(nextWeekEnd.getDate() + daysUntilNextWeekEnd)
      return nextWeekEnd
    }
    default:
      return now
  }
}

export function formatDeadline(deadline?: Date): string {
  if (!deadline) return ''
  
  const date = new Date(deadline)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  
  return `${year}-${month}-${day} ${hours}:${minutes}`
}

export function parseDeadline(dateString: string): Date | undefined {
  const date = new Date(dateString)
  return isNaN(date.getTime()) ? undefined : date
}

export function isUrgent(deadline?: Date, isUrgentFlag?: boolean): boolean {
  if (isUrgentFlag) return true
  if (!deadline) return false
  
  const status = getDeadlineStatus(deadline)
  return status.isOverdue || status.isToday || status.remainingDays <= 1
}