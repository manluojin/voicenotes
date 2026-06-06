import React from 'react'
import { Pin, PinOff, Trash2 } from 'lucide-react'
import type { Note } from '@/types/note.types'
import { formatDate } from '@/utils/dateFormatter'
import { getDeadlineStatus } from '@/utils/deadlineUtils'
import { Button } from '@/components/ui/button'
import { UrgentBadge } from './UrgentBadge'
import { CountdownTimer } from './CountdownTimer'
import { cn } from '@/lib/utils'

interface NoteCardProps {
  note: Note
  onSelect: (note: Note) => void
  onDelete: (id: string) => void
  onTogglePin: (id: string) => void
}

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  onSelect,
  onDelete,
  onTogglePin,
}) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm('确定要删除这条笔记吗？')) {
      onDelete(note.id)
    }
  }

  const handleTogglePin = (e: React.MouseEvent) => {
    e.stopPropagation()
    onTogglePin(note.id)
  }

  const previewContent = note.content
    .replace(/[#*`]/g, '')
    .slice(0, 100)
    .trim()

  const deadlineStatus = note.deadline ? getDeadlineStatus(note.deadline) : null
  const isOverdue = deadlineStatus?.isOverdue

  return (
    <div
      className={cn(
        'p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md',
        note.isPinned
          ? 'bg-primary/5 border-primary/20'
          : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800',
        isOverdue && 'border-red-300 bg-red-50 dark:bg-red-900/20'
      )}
      onClick={() => onSelect(note)}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1 mr-2">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate">
              {note.title || '无标题'}
            </h3>
            <UrgentBadge show={!!(note.isUrgent || isOverdue)} />
          </div>
          {note.deadline && (
            <CountdownTimer deadline={note.deadline} />
          )}
        </div>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={handleTogglePin}
            title={note.isPinned ? '取消置顶' : '置顶'}
          >
            {note.isPinned ? (
              <PinOff className="h-3 w-3" />
            ) : (
              <Pin className="h-3 w-3" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-red-500 hover:text-red-600"
            onClick={handleDelete}
            title="删除"
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </div>
      {previewContent && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
          {previewContent}
        </p>
      )}
      <p className="text-xs text-gray-500 dark:text-gray-500">
        {formatDate(note.updatedAt)}
      </p>
    </div>
  )
}