// context/AppContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from 'react';

type AppContextType = {
  name: string;
  email: string;
  setName: (value: string) => void;
  setEmail: (value: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <AppContext.Provider value={{ name, email, setName, setEmail }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside the AppProvider');
  }
  return ctx;
}
