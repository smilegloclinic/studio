
"use client";

import React, { createContext, useState, useMemo } from 'react';
import type { Role, Clinic, User } from '@/lib/types';
import { users, clinics } from '@/lib/data';

interface AppContextType {
  role: Role;
  setRole: (role: Role) => void;
  login: (role: Role, userId?: string) => void;
  logout: () => void;
  clinic: Clinic | undefined;
  setClinic: (clinicId: string) => void;
  user: User; 
  availableClinics: Clinic[];
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppContextProvider({ children }: { children: React.ReactNode }) {
  // Default to a non-patient user initially
  const [user, setUser] = useState(users.find(u => u.role === 'Admin')!);
  const [currentClinicId, setCurrentClinicId] = useState<string>(user.accessibleClinics[0]);

  const availableClinics = useMemo(() => {
    return clinics.filter(c => user.accessibleClinics.includes(c.id));
  }, [user]);

  const login = (role: Role, userId?: string) => {
    const newUser = users.find(u => (userId ? u.id === userId : u.role === role));
    if (newUser) {
      setUser(newUser);
      if (newUser.role !== 'Patient') {
        const firstAccessibleClinic = clinics.find(c => newUser.accessibleClinics.includes(c.id));
        setCurrentClinicId(firstAccessibleClinic?.id || '');
      } else {
        setCurrentClinicId('');
      }
    }
  };

  const logout = () => {
    const adminUser = users.find(u => u.role === 'Admin')!;
    setUser(adminUser);
    setCurrentClinicId(adminUser.accessibleClinics[0]);
  };
  
  const setRole = (role: Role) => {
    login(role);
  };

  const setClinic = (clinicId: string) => {
    setCurrentClinicId(clinicId);
  };
  
  const clinic = clinics.find(c => c.id === currentClinicId);

  const value = {
    role: user.role,
    setRole,
    login,
    logout,
    clinic,
    setClinic,
    user,
    availableClinics
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
