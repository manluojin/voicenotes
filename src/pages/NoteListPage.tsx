import React, { useEffect, useMemo } from 'react'
import { Plus, Search, Settings, Bell, BellOff } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { NoteCard } from '@/components/notes/NoteCard'
import { Button } from '@/components/ui/button'
import { useNoteStore } from '@/stores/noteStore'
import { useUIStore } from '@/stores/uiStore'
import { useDeadlineNotifications } from '@/hooks/useDeadlineNotifications'
import { getDeadlineStatus } from '@/utils/deadlineUtils'

export const NoteListPage: React.FC = () => {
  const navigate = useNavigate()
  const { notes, loading, fetchNotes, createNote, deleteNote, togglePin } = useNoteStore()
  const { searchQuery, setSearchQuery } = useUIStore()
  const { hasPermission, pendingNotes, requestPermission } = useDeadlineNotifications(notes)

  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  const filteredNotes = useMemo(() => {
    if (!searchQuery.trim()) return notes
    
    const lowerQuery = searchQuery.toLowerCase()
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(lowerQuery) ||
        note.content.toLowerCase().includes(lowerQuery)
    )
  }, [notes, searchQuery])

  const sortNotesByUrgency = (notesList: typeof notes) => {
    return [...notesList].sort((a, b) => {
      const aStatus = a.deadline ? getDeadlineStatus(a.deadline) : null
      const bStatus = b.deadline ? getDeadlineStatus(b.deadline) : null

      if (a.isUrgent && !b.isUrgent) return -1
      if (!a.isUrgent && b.isUrgent) return 1

      if (aStatus?.isOverdue && !bStatus?.isOverdue) return -1
      if (!aStatus?.isOverdue && bStatus?.isOverdue) return 1

      if (aStatus?.isToday && !bStatus?.isToday) return -1
      if (!aStatus?.isToday && bStatus?.isToday) return 1

      if (a.isPinned && !b.isPinned) return -1
      if (!a.isPinned && b.isPinned) return 1

      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    })
  }

  const { pinnedNotes, otherNotes } = useMemo(() => {
    const sortedNotes = sortNotesByUrgency(filteredNotes)
    const pinned = sortedNotes.filter((note) => note.isPinned)
    const other = sortedNotes.filter((note) => !note.isPinned)
    return { pinnedNotes: pinned, otherNotes: other }
  }, [filteredNotes])

  const handleCreateNote = async () => {
    const note = await createNote('', '', undefined, false)
    navigate(`/note/${note.id}`)
  }

  const handleSelectNote = (note: any) => {
    navigate(`/note/${note.id}`)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b dark:border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">VoiceNotes</h1>
          <div className="flex items-center gap-2">
            {pendingNotes.length > 0 && (
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={requestPermission}
                  className="relative"
                >
                  <Bell className="h-5 w-5 text-red-500 animate-pulse" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {pendingNotes.length}
                  </span>
                </Button>
              </div>
            )}
            {!hasPermission && !pendingNotes.length && (
              <Button
                variant="ghost"
                size="icon"
                onClick={requestPermission}
                title="开启通知"
              >
                <BellOff className="h-5 w-5" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/settings')}
              title="设置"
            >
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索笔记..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <Button onClick={handleCreateNote} className="bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            新建
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">加载中...</p>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <p className="text-gray-500 mb-4">
              {searchQuery ? '没有找到匹配的笔记' : '还没有笔记'}
            </p>
            {!searchQuery && (
              <Button onClick={handleCreateNote} className="bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                创建第一条笔记
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {pinnedNotes.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-gray-500 mb-2">置顶</h2>
                <div className="space-y-2">
                  {pinnedNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onSelect={handleSelectNote}
                      onDelete={deleteNote}
                      onTogglePin={togglePin}
                    />
                  ))}
                </div>
              </div>
            )}

            {otherNotes.length > 0 && (
              <div>
                {pinnedNotes.length > 0 && (
                  <h2 className="text-sm font-semibold text-gray-500 mb-2 mt-6">其他</h2>
                )}
                <div className="space-y-2">
                  {otherNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onSelect={handleSelectNote}
                      onDelete={deleteNote}
                      onTogglePin={togglePin}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}