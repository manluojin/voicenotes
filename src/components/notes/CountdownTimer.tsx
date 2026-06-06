import { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getDeadlineStatus } from '@/utils/deadlineUtils'

interface CountdownTimerProps {
  deadline?: Date
  className?: string
}

export function CountdownTimer({ deadline, className }: CountdownTimerProps) {
  const [status, setStatus] = useState(getDeadlineStatus(deadline))

  useEffect(() => {
    if (!deadline) return

    const interval = setInterval(() => {
      setStatus(getDeadlineStatus(deadline))
    }, 60000)

    return () => clearInterval(interval)
  }, [deadline])

  if (!deadline || !status.statusText) return null

  const isUrgentColor = status.isOverdue || status.isToday

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 text-sm',
        isUrgentColor 
          ? 'text-red-600 dark:text-red-400' 
          : 'text-gray-500 dark:text-gray-400',
        className
      )}
    >
      <Clock className={cn('w-4 h-4', isUrgentColor && 'animate-pulse')} />
      <span className={cn(isUrgentColor && 'font-medium')}>
        {status.statusText}
      </span>
    </div>
  )
}