import { useContext, useState } from 'react';
import { SpeechContext } from '../context/SpeechContext';

export const TextSpeaker = () => {
  const { texto } = useContext(SpeechContext);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [procesando, setProcesando] = useState(false);

  const handleSpeak = () => {
    if (!texto) {
      alert('No hay texto para reproducir');
      return;
    }
    
    setProcesando(true);
    
    setTimeout(() => {
      const msg = new SpeechSynthesisUtterance(texto);
      msg.lang = 'es-ES';
      
      msg.onstart = () => {
        setProcesando(false);
        setReproduciendo(true);
      };
      
      msg.onend = () => {
        setReproduciendo(false);
      };
      
      msg.onerror = () => {
        setProcesando(false);
        setReproduciendo(false);
      };
      
      speechSynthesis.speak(msg);
    }, 500);
  };

  const handleStop = () => {
    speechSynthesis.cancel();
    setReproduciendo(false);
    setProcesando(false);
  };

  return (
    <div className="mt-4">
      {texto && (
        <>
          <p className="p-4 bg-gray-100 rounded text-gray-800 mb-4">
            <strong>Texto reconocido:</strong> {texto}
          </p>
          {!reproduciendo && !procesando && (
            <button 
              onClick={handleSpeak}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              🔊 Reproducir
            </button>
          )}
          
          {procesando && (
            <div className="flex items-center gap-2">
              <span className="animate-spin">⏳</span>
              <span>Procesando...</span>
            </div>
          )}
          
          {reproduciendo && (
            <button 
              onClick={handleStop}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              ⏹️ Detener
            </button>
          )}
        </>
      )}
    </div>
  );
};


