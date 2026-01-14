import './App.css'
import { SpeechProvider } from './context/SpeechContext'
import { VoiceRecorder } from './components/VoiceRecorder'
import { TextSpeaker } from './components/TextSpeaker'

function App() {
  return (
    <SpeechProvider>
      <div className="p-8">
        <h1 className="text-3xl font-bold underline">
          Reconocedor de Voz
        </h1>
        <VoiceRecorder />
        <TextSpeaker />
      </div>
    </SpeechProvider>
  )
}

export default App
