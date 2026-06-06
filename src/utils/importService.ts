import type { Note } from '@/types/note.types'
import { NoteRepository } from '@/db/noteRepository'

export async function importNotes(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = async (e) => {
      try {
        const content = e.target?.result as string
        const notes = JSON.parse(content) as Note[]
        
        let importedCount = 0
        for (const note of notes) {
          await NoteRepository.create({
            title: note.title,
            content: note.content,
            isPinned: note.isPinned,
            isUrgent: note.isUrgent ?? false,
            deadline: note.deadline,
          })
          importedCount++
        }
        
        resolve(importedCount)
      } catch (error) {
        reject(new Error('导入失败，请检查文件格式'))
      }
    }
    reader.onerror = () => reject
    reader.readAsText(file)
  })
}
