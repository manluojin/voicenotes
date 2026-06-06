import Dexie, { Table } from 'dexie'
import type { Note } from '@/types/note.types'

export class VoiceNotesDB extends Dexie {
  notes!: Table<Note, string>

  constructor() {
    super('VoiceNotesDB')
    this.version(1).stores({
      notes: 'id, title, isPinned, createdAt, updatedAt',
    })
    this.version(2).stores({
      notes: 'id, title, isPinned, createdAt, updatedAt, deadline, isUrgent',
    }).upgrade((tx) => {
      tx.table('notes').toCollection().modify((note: any) => {
        note.deadline = undefined
        note.isUrgent = false
      })
    })
  }
}

export const db = new VoiceNotesDB()