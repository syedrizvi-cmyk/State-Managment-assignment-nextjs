"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type LoaderContextType = {
  loading: boolean;
  setLoading: (value: boolean) => void;
};

const LoaderContext = createContext<LoaderContextType | undefined>(
  undefined
);

export function LoaderProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState<boolean>(false);

  return (
    <LoaderContext.Provider value={{ loading, setLoading }}>
      {children}
    </LoaderContext.Provider>
  );
}
export function useLoader() {
  const context = useContext(LoaderContext);
  if (!context) {
    throw new Error("useLoader must be used inside LoaderProvider");
  }
  return context;
}
