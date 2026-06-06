import React, { useState } from 'react'
import { ArrowLeft, Sun, Moon, Download, Upload } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useUIStore } from '@/stores/uiStore'
import { useNoteStore } from '@/stores/noteStore'
import { exportNotes } from '@/utils/exportService'
import { importNotes } from '@/utils/importService'

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useUIStore()
  const { notes, fetchNotes } = useNoteStore()
  const [importStatus, setImportStatus] = useState<string | null>(null)
  const [importError, setImportError] = useState<string | null>(null)

  const handleExport = () => {
    exportNotes(notes)
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setImportStatus('正在导入...')
    setImportError(null)

    try {
      const count = await importNotes(file)
      setImportStatus(`成功导入 ${count} 条笔记`)
      await fetchNotes()
    } catch (error) {
      setImportError(error instanceof Error ? error.message : '导入失败')
    }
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
        <h1 className="text-xl font-bold ml-4 text-gray-900 dark:text-white">设置</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* 主题设置 */}
          <section>
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">外观</h2>
            <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <div className="flex items-center gap-3">
                {theme === 'light' ? (
                  <Sun className="h-5 w-5 text-gray-600" />
                ) : (
                  <Moon className="h-5 w-5 text-gray-600" />
                )}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">主题</p>
                  <p className="text-sm text-gray-500">
                    当前: {theme === 'light' ? '浅色' : '深色'}
                  </p>
                </div>
              </div>
              <Button onClick={toggleTheme} variant="outline">
                切换
              </Button>
            </div>
          </section>

          {/* 数据管理 */}
          <section>
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">数据管理</h2>
            <div className="space-y-4">
              {/* 导出 */}
              <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                <div className="flex items-center gap-3">
                  <Download className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">导出笔记</p>
                    <p className="text-sm text-gray-500">
                      共 {notes.length} 条笔记
                    </p>
                  </div>
                </div>
                <Button onClick={handleExport} variant="outline" disabled={notes.length === 0}>
                  导出
                </Button>
              </div>

              {/* 导入 */}
              <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                <div className="flex items-center gap-3">
                  <Upload className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">导入笔记</p>
                    <p className="text-sm text-gray-500">
                      从 JSON 文件导入
                    </p>
                  </div>
                </div>
                <div>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImport}
                    className="hidden"
                    id="import-file"
                  />
                  <label htmlFor="import-file" className="cursor-pointer">
                    <Button variant="outline">
                      选择文件
                    </Button>
                  </label>
                </div>
              </div>

              {/* 导入状态 */}
              {importStatus && (
                <p className="text-sm text-green-600 dark:text-green-400">{importStatus}</p>
              )}
              {importError && (
                <p className="text-sm text-red-600 dark:text-red-400">{importError}</p>
              )}
            </div>
          </section>

          {/* 关于 */}
          <section>
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">关于</h2>
            <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <p className="text-gray-600 dark:text-gray-400">VoiceNotes v1.0.0</p>
              <p className="text-sm text-gray-500 mt-2">
                一个支持语音输入的 Markdown 笔记应用
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
