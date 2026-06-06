import { describe, expect, it } from 'vitest'
import { getDeadlineStatus, createQuickDeadline, formatDeadline, parseDeadline, isUrgent } from '@/utils/deadlineUtils'

describe('deadlineUtils', () => {
  describe('getDeadlineStatus', () => {
    it('should return empty status when deadline is undefined', () => {
      const result = getDeadlineStatus(undefined)
      expect(result.isOverdue).toBe(false)
      expect(result.isToday).toBe(false)
      expect(result.isTomorrow).toBe(false)
      expect(result.isThisWeek).toBe(false)
      expect(result.remainingDays).toBe(0)
      expect(result.remainingHours).toBe(0)
      expect(result.statusText).toBe('')
    })

    it('should detect overdue deadline', () => {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      
      const result = getDeadlineStatus(yesterday)
      expect(result.isOverdue).toBe(true)
      expect(result.statusText).toBe('逾期1天')
    })

    it('should detect today deadline', () => {
      const today = new Date()
      today.setHours(23, 59, 59, 999)
      
      const result = getDeadlineStatus(today)
      expect(result.isToday).toBe(true)
      expect(result.isOverdue).toBe(false)
    })

    it('should detect tomorrow deadline', () => {
      const tomorrow = new Date()
      tomorrow.setDate(tomorrow.getDate() + 1)
      tomorrow.setHours(23, 59, 59, 999)
      
      const result = getDeadlineStatus(tomorrow)
      expect(result.isTomorrow).toBe(true)
      expect(result.isToday).toBe(false)
    })

    it('should calculate remaining days correctly', () => {
      const futureDate = new Date()
      futureDate.setDate(futureDate.getDate() + 5)
      
      const result = getDeadlineStatus(futureDate)
      expect(result.remainingDays).toBe(5)
      expect(result.statusText).toBe('5天后截止')
    })
  })

  describe('createQuickDeadline', () => {
    it('should create today deadline', () => {
      const deadline = createQuickDeadline('today')
      const today = new Date()
      today.setHours(23, 59, 59, 999)
      
      expect(deadline.getDate()).toBe(today.getDate())
      expect(deadline.getMonth()).toBe(today.getMonth())
      expect(deadline.getFullYear()).toBe(today.getFullYear())
    })

    it('should create tomorrow deadline', () => {
      const deadline = createQuickDeadline('tomorrow')
      const tomorrow = new Date()
      tomorrow.setDate(tomorrow.getDate() + 1)
      tomorrow.setHours(23, 59, 59, 999)
      
      expect(deadline.getDate()).toBe(tomorrow.getDate())
    })

    it('should create this week deadline', () => {
      const deadline = createQuickDeadline('thisWeek')
      const today = new Date()
      const dayOfWeek = today.getDay()
      const daysUntilEndOfWeek = dayOfWeek === 0 ? 6 : 7 - dayOfWeek
      const weekEnd = new Date(today)
      weekEnd.setDate(weekEnd.getDate() + daysUntilEndOfWeek)
      
      expect(deadline.getDay()).toBe(weekEnd.getDay())
    })
  })

  describe('formatDeadline', () => {
    it('should return empty string when deadline is undefined', () => {
      expect(formatDeadline(undefined)).toBe('')
    })

    it('should format deadline correctly', () => {
      const date = new Date('2024-01-15T14:30:00')
      expect(formatDeadline(date)).toBe('2024-01-15 14:30')
    })
  })

  describe('parseDeadline', () => {
    it('should parse valid date string', () => {
      const result = parseDeadline('2024-01-15T14:30:00')
      expect(result).toBeInstanceOf(Date)
      expect(result?.getFullYear()).toBe(2024)
    })

    it('should return undefined for invalid date string', () => {
      const result = parseDeadline('invalid-date')
      expect(result).toBeUndefined()
    })
  })

  describe('isUrgent', () => {
    it('should return true when isUrgentFlag is true', () => {
      expect(isUrgent(undefined, true)).toBe(true)
    })

    it('should return false when deadline is undefined', () => {
      expect(isUrgent(undefined, false)).toBe(false)
    })

    it('should return true for overdue deadline', () => {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      expect(isUrgent(yesterday, false)).toBe(true)
    })

    it('should return true for today deadline', () => {
      const today = new Date()
      today.setHours(23, 59, 59, 999)
      expect(isUrgent(today, false)).toBe(true)
    })

    it('should return true for deadline within 1 day', () => {
      const tomorrow = new Date()
      tomorrow.setDate(tomorrow.getDate() + 1)
      expect(isUrgent(tomorrow, false)).toBe(true)
    })

    it('should return false for deadline more than 1 day away', () => {
      const futureDate = new Date()
      futureDate.setDate(futureDate.getDate() + 3)
      expect(isUrgent(futureDate, false)).toBe(false)
    })
  })
})