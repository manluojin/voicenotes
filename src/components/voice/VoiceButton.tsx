import React from 'react'
import { Mic, Square } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface VoiceButtonProps {
  isListening: boolean
  onStart: () => void
  onStop: () => void
  isSupported: boolean
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  isListening,
  onStart,
  onStop,
  isSupported,
}) => {
  if (!isSupported) {
    return (
      <Button
        variant="outline"
        size="icon"
        disabled
        title="浏览器不支持语音识别"
      >
        <Mic className="h-4 w-4 opacity-50" />
      </Button>
    )
  }

  return (
    <Button
      variant={isListening ? "destructive" : "outline"}
      size="icon"
      onClick={isListening ? onStop : onStart}
      title={isListening ? "停止录音" : "开始语音输入"}
      className={`transition-all ${isListening ? 'animate-pulse' : ''}`}
    >
      {isListening ? (
        <Square className="h-4 w-4" />
      ) : (
        <Mic className="h-4 w-4" />
      )}
    </Button>
  )
}
