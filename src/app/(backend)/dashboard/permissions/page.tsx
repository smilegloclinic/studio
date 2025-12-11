
"use client";

import React, { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, Search, Save, Building2, Users, CheckSquare, Square } from 'lucide-react';
import { useAppContext } from '@/hooks/use-app-context';
import { users as allUsers, clinics as allClinics } from '@/lib/data';
import type { User } from '@/lib/types';
import { Role } from '@/lib/types';

// Mock data based on your app structure
const mockRoles: Role[] = ["Admin", "Doctor", "Receptionist", "Finance", "Author"];

const mockPermissions = [
  { name: 'manage_patients', display_name: 'Manage Patients', category: 'Patients' },
  { name: 'view_patients', display_name: 'View Patients', category: 'Patients' },
  { name: 'manage_appointments', display_name: 'Manage Appointments', category: 'Appointments' },
  { name: 'view_appointments', display_name: 'View Appointments', category: 'Appointments' },
  { name: 'manage_billing', display_name: 'Manage Billing', category: 'Billing' },
  { name
: 'view_billing', display_name: 'View Billing', category: 'Billing' },
  { name: 'manage_staff', display_name: 'Manage Staff', category: 'Administration' },
  { name: 'manage_clinics', display_name: 'Manage Clinics', category: 'Administration' },
  { name: 'manage_content', display_name: 'Manage Content', category: 'Content' },
];

type RoleSummary = {
  id: Role;
  name: Role;
  permissions: string[];
};

const PermissionsPage: React.FC = () => {
  const { user } = useAppContext();
  const [activeTab, setActiveTab] = useState('role-permissions');
  
  const [roles, setRoles] = useState<RoleSummary[]>([]);
  const [selectedRoleId, setSelectedRoleId] = useState<Role | null>(null);
  const [filter, setFilter] = useState<string>('');
  
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [clinicFilter, setClinicFilter] = useState<string>('');

  const selectedRole = useMemo(() => roles.find(r => r.id === selectedRoleId) || null, [roles, selectedRoleId]);

  useEffect(() => {
    const mappedRoles: RoleSummary[] = mockRoles.map(role => ({
      id: role,
      name: role,
      permissions: [], // Initially no permissions
    }));
    setRoles(mappedRoles);
    if (mappedRoles.length > 0) {
      setSelectedRoleId(mappedRoles[0].id);
    }
  }, []);

  const togglePermission = (perm: string) => {
    if (!selectedRole) return;
    setRoles(prev => prev.map(r => r.id === selectedRole.id ? {
      ...r,
      permissions: r.permissions.includes(perm)
        ? r.permissions.filter(p => p !== perm)
        : [...r.permissions, perm]
    } : r));
  };
  
  const saveChanges = () => {
      // In a real app, you would save this to the backend.
      console.log("Saving changes for role:", selectedRole);
  }

  const filteredPermissions = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return mockPermissions;
    return mockPermissions.filter(p => p.name.toLowerCase().includes(q) || p.display_name.toLowerCase().includes(q));
  }, [filter]);

  const filteredUsers = useMemo(() => {
    const q = clinicFilter.trim().toLowerCase();
    if (!q) return allUsers.filter(u => u.role !== 'Patient');
    return allUsers.filter(u => u.role !== 'Patient' && (u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)));
  }, [clinicFilter]);
  
  const selectedUser = useMemo(() => {
      return allUsers.find(u => u.id === selectedUserId) || null;
  },[selectedUserId]);

  const selectAllPermissions = () => {
    if (!selectedRole) return;
    const filteredPermissionNames = filteredPermissions.map(p => p.name);
    setRoles(prev => prev.map(r => r.id === selectedRole.id ? {
      ...r,
      permissions: [...new Set([...r.permissions, ...filteredPermissionNames])]
    } : r));
  };

  const deselectAllPermissions = () => {
    if (!selectedRole) return;
    const filteredPermissionNames = filteredPermissions.map(p => p.name);
    setRoles(prev => prev.map(r => r.id === selectedRole.id ? {
      ...r,
      permissions: r.permissions.filter(p => !filteredPermissionNames.includes(p))
    } : r));
  };
  
  const allPermissionsSelected = useMemo(() => {
    if (!selectedRole || filteredPermissions.length === 0) return false;
    const filteredPermissionNames = filteredPermissions.map(p => p.name);
    return filteredPermissionNames.every(permName => selectedRole.permissions.includes(permName));
  }, [selectedRole, filteredPermissions]);

  const toggleClinicAccess = (userId: string, clinicId: string) => {
    // This is a mock function. In a real app, this would update the backend.
    console.log(`Toggling clinic ${clinicId} for user ${userId}`);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><Shield className="h-6 w-6"/> Permissions</h1>
          <p className="text-muted-foreground">Manage role and clinic permissions</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-[400px] grid-cols-2">
          <TabsTrigger value="role-permissions" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Role Permissions
          </TabsTrigger>
          <TabsTrigger value="clinic-permissions" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Clinic Access
          </TabsTrigger>
        </TabsList>

        <TabsContent value="role-permissions" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Roles</CardTitle>
                <CardDescription>Select a role to manage permissions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {roles.map(role => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRoleId(role.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-md border text-left ${selectedRoleId === role.id ? 'bg-primary/5 border-primary' : 'border-muted'}`}
                  >
                    <Badge variant={role.name === 'Admin' ? 'default' : 'secondary'} className="capitalize">{role.name}</Badge>
                    <span className="text-xs text-muted-foreground">{role.permissions.length} perms</span>
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <CardTitle>Permissions for {selectedRole?.name}</CardTitle>
                  <Button size="sm" onClick={saveChanges} disabled={!selectedRole}>
                    <Save className="h-4 w-4 mr-2"/>
                    Save Changes
                  </Button>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder={'Search permissions...'} className="pl-9" value={filter} onChange={e => setFilter(e.target.value)} />
                </div>
                 {selectedRole && filteredPermissions.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={allPermissionsSelected ? deselectAllPermissions : selectAllPermissions}
                      className="flex items-center gap-2"
                    >
                      {allPermissionsSelected ? <Square className="h-4 w-4" /> : <CheckSquare className="h-4 w-4" />}
                      {allPermissionsSelected ? 'Deselect All' : 'Select All'}
                    </Button>
                    <span className="text-xs text-muted-foreground">
                      {selectedRole.permissions.filter(p => filteredPermissions.some(fp => fp.name === p)).length} 
                      {' of '} 
                      {filteredPermissions.length} 
                      {' selected'}
                    </span>
                  </div>
                )}
              </CardHeader>
              <Separator />
              <CardContent className="pt-4">
                {!selectedRole ? (
                  <div className="text-sm text-muted-foreground">Select a role to view and update its permissions.</div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-2 max-h-[60vh] overflow-auto pr-1">
                    {filteredPermissions.map(perm => {
                      const checked = selectedRole.permissions.includes(perm.name);
                      return (
                        <label key={perm.name} className={`flex items-center gap-3 p-2 rounded-md border ${checked ? 'bg-primary/5 border-primary' : 'border-muted'}`}>
                          <input type="checkbox" checked={checked} onChange={() => togglePermission(perm.name)} />
                          <div>
                            <div className="font-medium text-sm">{perm.display_name || perm.name}</div>
                            <div className="text-xs text-muted-foreground">{perm.name}</div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="clinic-permissions" className="space-y-6 mt-6">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Users
                </CardTitle>
                <CardDescription>Select a user to manage clinic access</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder={'Search users...'} 
                    className="pl-9" 
                    value={clinicFilter} 
                    onChange={e => setClinicFilter(e.target.value)} 
                  />
                </div>
                <div className="space-y-2 max-h-[60vh] overflow-auto pr-1">
                  {filteredUsers.map(u => (
                    <button
                      key={u.id}
                      onClick={() => setSelectedUserId(u.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-md border text-left ${selectedUserId === u.id ? 'bg-primary/5 border-primary' : 'border-muted'}`}
                    >
                      <div className="flex flex-col">
                        <span className="font-medium text-sm">{u.name}</span>
                        <span className="text-xs text-muted-foreground">{u.email}</span>
                        <span className="text-xs font-medium text-blue-600 capitalize">{u.role}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Clinic Access
                  </CardTitle>
                   <Button size="sm" onClick={() => {}} disabled={!selectedUser}>
                    <Save className="h-4 w-4 mr-2"/>
                    Save Changes
                  </Button>
                </div>
                {selectedUser && (
                  <CardDescription>
                    Managing clinic access for <strong>{selectedUser.name}</strong>
                  </CardDescription>
                )}
              </CardHeader>
              <Separator />
              <CardContent className="pt-4">
                {!selectedUser ? (
                  <div className="text-sm text-muted-foreground">Select a user to view and manage their clinic access.</div>
                ) : (
                  <div className="space-y-3 max-h-[60vh] overflow-auto pr-1">
                    {allClinics.map(clinic => {
                      const hasAccess = selectedUser.accessibleClinics.includes(clinic.id);
                      return (
                        <label 
                          key={clinic.id} 
                          className={`flex items-center justify-between p-3 rounded-md border transition-colors cursor-pointer ${hasAccess ? 'bg-primary/5 border-primary' : 'border-muted hover:bg-muted/50'}`}
                        >
                          <div className="flex items-center gap-3">
                            <input 
                              type="checkbox" 
                              checked={hasAccess} 
                              onChange={() => toggleClinicAccess(selectedUser.id, clinic.id)}
                              className="cursor-pointer"
                            />
                            <div>
                              <div className="font-medium text-sm">{clinic.name}</div>
                               <div className="text-xs text-muted-foreground">{clinic.type}</div>
                            </div>
                          </div>
                          <Badge variant={hasAccess ? 'default' : 'secondary'} className="text-xs">
                            {hasAccess ? 'Access Granted' : 'No Access'}
                          </Badge>
                        </label>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PermissionsPage;

    