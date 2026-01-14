import { createContext, useState } from 'react';

export const SpeechContext = createContext();

export const SpeechProvider = ({ children }) => {
  const [texto, setTexto] = useState('');

  return (
    <SpeechContext.Provider value={{ texto, setTexto }}>
      {children}
    </SpeechContext.Provider>
  );
};
