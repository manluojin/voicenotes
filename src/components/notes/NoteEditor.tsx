import { useEffect, useRef } from 'react'
import { Save, Bold, Type } from 'lucide-react'
import { VoiceButton } from '@/components/voice/VoiceButton'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import { DeadlinePicker } from './DeadlinePicker'
import '@/styles/markdown.css'

interface NoteEditorProps {
  title: string
  content: string
  deadline?: Date
  isUrgent: boolean
  onTitleChange: (title: string) => void
  onContentChange: (content: string) => void
  onDeadlineChange: (deadline?: Date) => void
  onUrgentChange: (isUrgent: boolean) => void
  isSaving: boolean
  onSave: () => void
}

const COLORS = [
  { name: '红色', value: '#EF4444' },
  { name: '蓝色', value: '#3B82F6' },
  { name: '黑色', value: '#1F2937' },
  { name: '绿色', value: '#22C55E' },
  { name: '橙色', value: '#F97316' },
  { name: '黄色', value: '#EAB308' },
  { name: '紫色', value: '#8B5CF6' },
]

const insertTextAtCursor = (textarea: HTMLTextAreaElement, text: string) => {
  const start = textarea.selectionStart
  const end = textarea.selectionEnd
  const before = textarea.value.substring(0, start)
  const after = textarea.value.substring(end)
  textarea.value = before + text + after
  setTimeout(() => {
    textarea.selectionStart = textarea.selectionEnd = start + text.length
  }, 0)
}

export const NoteEditor: React.FC<NoteEditorProps> = ({
  title,
  content,
  deadline,
  isUrgent,
  onTitleChange,
  onContentChange,
  onDeadlineChange,
  onUrgentChange,
  isSaving,
  onSave,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    resetTranscript,
    isSupported,
  } = useSpeechRecognition()

  useEffect(() => {
    if (transcript && !isListening) {
      onContentChange(content + transcript)
      resetTranscript()
    }
  }, [transcript, isListening, content, onContentChange, resetTranscript])

  const handleBold = () => {
    if (textareaRef.current) {
      insertTextAtCursor(textareaRef.current, '**文本**')
      onContentChange(textareaRef.current.value)
    }
  }

  const handleColor = (color: string) => {
    if (textareaRef.current) {
      const colorName = COLORS.find(c => c.value === color)?.name || ''
      insertTextAtCursor(textareaRef.current, `==${colorName}==`)
      onContentChange(textareaRef.current.value)
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b dark:border-gray-800">
        <input
          type="text"
          placeholder="笔记标题..."
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          className="flex-1 text-xl font-semibold bg-transparent border-none outline-none text-gray-900 dark:text-white"
        />
        <div className="flex items-center gap-2">
          {isSaving && (
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Save className="h-3 w-3 animate-spin" />
              <span>保存中...</span>
            </div>
          )}
          <button
            onClick={onSave}
            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Save className="h-4 w-4" />
            保存
          </button>
          <VoiceButton
            isListening={isListening}
            onStart={startListening}
            onStop={stopListening}
            isSupported={isSupported}
          />
        </div>
      </div>

      {isListening && transcript && (
        <div className="px-4 py-2 bg-yellow-50 dark:bg-yellow-900/20 border-b border-yellow-200 dark:border-yellow-900">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            正在识别: {transcript}
          </p>
        </div>
      )}

      <div className="px-4 py-3 border-b dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
        <DeadlinePicker
          value={deadline}
          onChange={onDeadlineChange}
          isUrgent={isUrgent}
          onUrgentChange={onUrgentChange}
        />
      </div>

      <div className="px-4 py-2 border-b dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <button
              onClick={handleBold}
              className="flex items-center gap-1 px-2 py-1 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title="加粗"
            >
              <Bold className="h-4 w-4" />
              <span className="font-bold">B</span>
            </button>
          </div>
          <div className="flex items-center gap-1">
            <Type className="h-4 w-4 text-gray-500" />
            <div className="flex gap-1">
              {COLORS.map((color) => (
                <button
                  key={color.value}
                  onClick={() => handleColor(color.value)}
                  className="w-6 h-6 rounded border border-gray-300 dark:border-gray-600 hover:scale-110 transition-transform"
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-full flex flex-col">
          <textarea
            ref={textareaRef}
            placeholder="开始写点什么..."
            value={content}
            onChange={(e) => onContentChange(e.target.value)}
            className="flex-1 w-full p-4 resize-none bg-transparent border-none outline-none text-gray-900 dark:text-white"
          />
        </div>
      </div>
    </div>
  )
}