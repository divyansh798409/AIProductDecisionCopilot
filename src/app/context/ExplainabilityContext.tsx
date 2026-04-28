import { createContext, useContext, useState, ReactNode } from 'react';

interface ExplainabilityContextType {
  explainabilityMode: boolean;
  toggleExplainabilityMode: () => void;
}

const ExplainabilityContext = createContext<ExplainabilityContextType | undefined>(undefined);

export function ExplainabilityProvider({ children }: { children: ReactNode }) {
  const [explainabilityMode, setExplainabilityMode] = useState(false);

  const toggleExplainabilityMode = () => {
    setExplainabilityMode(prev => !prev);
  };

  return (
    <ExplainabilityContext.Provider value={{ explainabilityMode, toggleExplainabilityMode }}>
      {children}
    </ExplainabilityContext.Provider>
  );
}

export function useExplainability() {
  const context = useContext(ExplainabilityContext);
  if (context === undefined) {
    throw new Error('useExplainability must be used within an ExplainabilityProvider');
  }
  return context;
}
