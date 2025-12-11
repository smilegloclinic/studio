"use client";

import { useContext } from 'react';
import { AppContext } from '@/contexts/app-context';

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
}
