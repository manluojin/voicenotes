
import { Calendar, Clock, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { QuickDeadlineOption } from '@/types/note.types'
import { createQuickDeadline } from '@/utils/deadlineUtils'

interface DeadlinePickerProps {
  value?: Date
  onChange: (deadline?: Date) => void
  isUrgent: boolean
  onUrgentChange: (isUrgent: boolean) => void
}

const quickOptions: { value: QuickDeadlineOption; label: string }[] = [
  { value: 'today', label: '今天' },
  { value: 'tomorrow', label: '明天' },
  { value: 'thisWeek', label: '本周' },
  { value: 'nextWeek', label: '下周' },
]

export function DeadlinePicker({ value, onChange, isUrgent, onUrgentChange }: DeadlinePickerProps) {
  const handleQuickSelect = (option: QuickDeadlineOption) => {
    onChange(createQuickDeadline(option))
  }

  const handleDateTimeChange = (dateStr: string, timeStr: string) => {
    if (!dateStr && !timeStr) {
      onChange(undefined)
      return
    }
    const dateTimeStr = dateStr && timeStr ? `${dateStr}T${timeStr}` : dateStr || timeStr
    const date = new Date(dateTimeStr)
    if (!isNaN(date.getTime())) {
      onChange(date)
    }
  }

  const formattedDate = value ? new Date(value).toISOString().split('T')[0] : ''
  const formattedTime = value 
    ? new Date(value).toTimeString().slice(0, 5) 
    : '23:59'

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">截止日期</span>
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={isUrgent}
            onChange={(e) => onUrgentChange(e.target.checked)}
            className="w-4 h-4 rounded border-gray-300 bg-white text-red-500 focus:ring-red-500 dark:border-gray-600 dark:bg-gray-800"
          />
          <span className="text-sm text-gray-600 dark:text-gray-400">紧急</span>
        </label>
      </div>

      <div className="flex gap-2">
        {quickOptions.map((option) => (
          <Button
            key={option.value}
            variant={value ? 'outline' : 'default'}
            size="sm"
            onClick={() => handleQuickSelect(option.value)}
            className={cn(
              'text-xs',
              value ? 'bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800' : ''
            )}
          >
            {option.label}
          </Button>
        ))}
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="date"
            value={formattedDate}
            onChange={(e) => handleDateTimeChange(e.target.value, formattedTime)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-800 text-sm"
          />
        </div>
        <div className="relative w-32">
          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="time"
            value={formattedTime}
            onChange={(e) => handleDateTimeChange(formattedDate, e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-800 text-sm"
          />
        </div>
        {value && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onChange(undefined)}
            className="h-10 w-10 text-gray-400 hover:text-red-500"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  )
}