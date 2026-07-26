import { createContext, useContext, useState } from "react";

const BootContext = createContext();

export const BootProvider = ({ children }) => {
  const [bootFinished, setBootFinished] = useState(false);

  return (
    <BootContext.Provider
      value={{
        bootFinished,
        setBootFinished,
      }}
    >
      {children}
    </BootContext.Provider>
  );
};

export const useBoot = () => useContext(BootContext);