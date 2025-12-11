"use client";

import React, { createContext, useState, useMemo } from 'react';
import type { Role, Clinic } from '@/lib/types';
import { users, clinics } from '@/lib/data';

interface AppContextType {
  role: Role;
  setRole: (role: Role) => void;
  clinic: Clinic | undefined;
  setClinic: (clinicId: string) => void;
  user: any; 
  availableClinics: Clinic[];
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppContextProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(users[1]); // Default to Admin
  const [currentClinicId, setCurrentClinicId] = useState<string>(user.accessibleClinics[0]);

  const availableClinics = useMemo(() => {
    return clinics.filter(c => user.accessibleClinics.includes(c.id));
  }, [user]);

  const setRole = (role: Role) => {
    const newUser = users.find(u => u.role === role);
    if (newUser) {
      setUser(newUser);
      // Reset clinic to the first accessible one for the new role
      const firstAccessibleClinic = clinics.find(c => newUser.accessibleClinics.includes(c.id));
      setCurrentClinicId(firstAccessibleClinic?.id || '');
    }
  };

  const setClinic = (clinicId: string) => {
    setCurrentClinicId(clinicId);
  };
  
  const clinic = clinics.find(c => c.id === currentClinicId);

  const value = {
    role: user.role,
    setRole,
    clinic,
    setClinic,
    user,
    availableClinics
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
