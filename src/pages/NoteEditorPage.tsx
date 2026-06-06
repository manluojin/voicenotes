import React, { useEffect, useState, useCallback } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useParams, useNavigate } from 'react-router-dom'
import { NoteEditor } from '@/components/notes/NoteEditor'
import { Button } from '@/components/ui/button'
import { useNoteStore } from '@/stores/noteStore'
import { useDebounce } from '@/hooks/useDebounce'

export const NoteEditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { notes, updateNote, fetchNotes } = useNoteStore()
  
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [deadline, setDeadline] = useState<Date | undefined>()
  const [isUrgent, setIsUrgent] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)

  const note = notes.find((n) => n.id === id)

  useEffect(() => {
    if (notes.length === 0) {
      fetchNotes()
    }
  }, [notes.length, fetchNotes])

  useEffect(() => {
    if (note) {
      setTitle(note.title)
      setContent(note.content)
      setDeadline(note.deadline)
      setIsUrgent(note.isUrgent)
    }
  }, [note])

  const debouncedTitle = useDebounce(title, 1000)
  const debouncedContent = useDebounce(content, 1000)
  const debouncedDeadline = useDebounce(deadline, 1000)
  const debouncedIsUrgent = useDebounce(isUrgent, 1000)

  const handleSave = useCallback(async () => {
    if (!id || !note) return

    setIsSaving(true)
    try {
      await updateNote(id, { title, content, deadline, isUrgent })
      setHasUnsavedChanges(false)
    } finally {
      setIsSaving(false)
    }
  }, [id, note, title, content, deadline, isUrgent, updateNote])

  useEffect(() => {
    if (note) {
      const hasChanges = 
        title !== note.title || 
        content !== note.content || 
        deadline?.getTime() !== note.deadline?.getTime() ||
        isUrgent !== note.isUrgent
      setHasUnsavedChanges(hasChanges)
    }
  }, [title, content, deadline, isUrgent, note])

  useEffect(() => {
    if (hasUnsavedChanges && id && note) {
      handleSave()
    }
  }, [debouncedTitle, debouncedContent, debouncedDeadline, debouncedIsUrgent])

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle)
  }

  const handleContentChange = (newContent: string) => {
    setContent(newContent)
  }

  const handleDeadlineChange = (newDeadline?: Date) => {
    setDeadline(newDeadline)
  }

  const handleUrgentChange = (newIsUrgent: boolean) => {
    setIsUrgent(newIsUrgent)
  }

  if (!note && notes.length > 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">笔记不存在</p>
      </div>
    )
  }

  if (!note) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">加载中...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center p-4 border-b dark:border-gray-800">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/')}
          title="返回"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-hidden">
        <NoteEditor
          title={title}
          content={content}
          deadline={deadline}
          isUrgent={isUrgent}
          onTitleChange={handleTitleChange}
          onContentChange={handleContentChange}
          onDeadlineChange={handleDeadlineChange}
          onUrgentChange={handleUrgentChange}
          isSaving={isSaving}
          onSave={handleSave}
        />
      </div>
    </div>
  )
}