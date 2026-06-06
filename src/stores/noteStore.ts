import { create } from 'zustand'
import type { Note } from '@/types/note.types'
import { NoteRepository } from '@/db/noteRepository'

interface NoteState {
  notes: Note[]
  loading: boolean
  currentNote: Note | null
  fetchNotes: () => Promise<void>
  createNote: (title: string, content: string, deadline?: Date, isUrgent?: boolean) => Promise<Note>
  updateNote: (id: string, updates: Partial<Note>) => Promise<Note | undefined>
  deleteNote: (id: string) => Promise<void>
  setCurrentNote: (note: Note | null) => void
  togglePin: (id: string) => Promise<void>
}

export const useNoteStore = create<NoteState>((set) => ({
  notes: [],
  loading: false,
  currentNote: null,

  fetchNotes: async () => {
    set({ loading: true })
    const notes = await NoteRepository.getAll()
    set({ notes, loading: false })
  },

  createNote: async (title: string, content: string, deadline, isUrgent) => {
    const note = await NoteRepository.create({
      title,
      content,
      isPinned: false,
      deadline,
      isUrgent: isUrgent ?? false,
    })
    set((state) => ({
      notes: [note, ...state.notes],
      currentNote: note,
    }))
    return note
  },

  updateNote: async (id: string, updates: Partial<Note>) => {
    const updatedNote = await NoteRepository.update(id, updates)
    if (updatedNote) {
      set((state) => ({
        notes: state.notes.map((n) => (n.id === id ? updatedNote : n)),
        currentNote: state.currentNote?.id === id ? updatedNote : state.currentNote,
      }))
    }
    return updatedNote
  },

  deleteNote: async (id: string) => {
    await NoteRepository.delete(id)
    set((state) => ({
      notes: state.notes.filter((n) => n.id !== id),
      currentNote: state.currentNote?.id === id ? null : state.currentNote,
    }))
  },

  setCurrentNote: (note: Note | null) => {
    set({ currentNote: note })
  },

  togglePin: async (id: string) => {
    const updatedNote = await NoteRepository.togglePin(id)
    if (updatedNote) {
      set((state) => ({
        notes: state.notes.map((n) => (n.id === id ? updatedNote : n)),
        currentNote: state.currentNote?.id === id ? updatedNote : state.currentNote,
      }))
    }
  },
}))