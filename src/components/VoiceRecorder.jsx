import { useContext, useState } from 'react';
import { SpeechContext } from '../context/SpeechContext';

export const VoiceRecorder = () => {
  const { setTexto } = useContext(SpeechContext);
  const [grabando, setGrabando] = useState(false);
  const [procesando, setProcesando] = useState(false);
  const [recognition, setRecognition] = useState(null);

  const handleListen = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert('Tu navegador no soporta reconocimiento de voz');
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = 'es-ES';
    rec.interimResults = false;

    rec.onstart = () => {
      setGrabando(true);
      setRecognition(rec);
    };

    rec.onend = () => {
      setGrabando(false);
      setProcesando(false);
    };
    
    rec.onresult = (event) => {
      try {
        setProcesando(false);
        const transcript = event.results[0][0].transcript;
        setTexto(transcript);
      } catch (error) {
        alert('Error al procesar el audio');
        console.error('Error:', error);
        setProcesando(false);
      }
    };

    rec.onerror = (event) => {
      alert(`Error: ${event.error}`);
      console.error('Error:', event.error);
      setGrabando(false);
      setProcesando(false);
    };

    rec.start();
  };

  const handleStop = () => {
    if (recognition) {
      setProcesando(true);
      recognition.stop();
    }
  };

  return (
    <div className="mt-4">
      {!grabando ? (
        <button 
          onClick={handleListen}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          🎤 Grabar voz
        </button>
      ) : (
        <button 
          onClick={handleStop}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          ⏹️ Detener
        </button>
      )}
      
      {procesando && (
        <div className="mt-4 flex items-center gap-2">
          <span className="animate-spin">⏳</span>
          <span>Procesando audio...</span>
        </div>
      )}
    </div>
  );
};

