import { db } from './database'
import type { Note, CreateNoteInput, UpdateNoteInput } from '@/types/note.types'

export class NoteRepository {
  static async create(input: CreateNoteInput): Promise<Note> {
    const now = new Date()
    const note: Note = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
      isUrgent: input.isUrgent ?? false,
    }
    await db.notes.add(note)
    return note
  }

  static async getAll(): Promise<Note[]> {
    return db.notes
      .orderBy('updatedAt')
      .reverse()
      .toArray()
  }

  static async getById(id: string): Promise<Note | undefined> {
    return db.notes.get(id)
  }

  static async update(id: string, input: UpdateNoteInput): Promise<Note | undefined> {
    const note = await db.notes.get(id)
    if (!note) return undefined

    const updatedNote: Note = {
      ...note,
      ...input,
      updatedAt: new Date(),
    }
    await db.notes.put(updatedNote)
    return updatedNote
  }

  static async delete(id: string): Promise<void> {
    await db.notes.delete(id)
  }

  static async search(query: string): Promise<Note[]> {
    const notes = await this.getAll()
    const lowerQuery = query.toLowerCase()
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(lowerQuery) ||
        note.content.toLowerCase().includes(lowerQuery)
    )
  }

  static async togglePin(id: string): Promise<Note | undefined> {
    const note = await db.notes.get(id)
    if (!note) return undefined

    const updatedNote: Note = {
      ...note,
      isPinned: !note.isPinned,
      updatedAt: new Date(),
    }
    await db.notes.put(updatedNote)
    return updatedNote
  }

  static async getOverdueNotes(): Promise<Note[]> {
    const now = new Date()
    return db.notes
      .where('deadline')
      .below(now.toISOString())
      .toArray()
  }

  static async getNotesDueToday(): Promise<Note[]> {
    const now = new Date()
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const endOfDay = new Date(startOfDay)
    endOfDay.setDate(endOfDay.getDate() + 1)

    return db.notes
      .where('deadline')
      .between(startOfDay.toISOString(), endOfDay.toISOString())
      .toArray()
  }

  static async getUrgentNotes(): Promise<Note[]> {
    const now = new Date()
    const twoDaysLater = new Date(now)
    twoDaysLater.setDate(twoDaysLater.getDate() + 2)

    const allNotes = await this.getAll()
    return allNotes.filter((note) => {
      return note.isUrgent || 
        (note.deadline && new Date(note.deadline) < twoDaysLater)
    })
  }
}