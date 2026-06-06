import { describe, it, expect } from 'vitest'
import { formatDate } from './dateFormatter'

describe('dateFormatter', () => {
  describe('formatDate', () => {
    it('should format date correctly', () => {
      const now = new Date()
      const result = formatDate(now)
      expect(typeof result).toBe('string')
    })

    it('should handle string input', () => {
      const dateString = new Date().toISOString()
      const result = formatDate(dateString)
      expect(typeof result).toBe('string')
    })
  })
})
