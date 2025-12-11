
"use client";

import { useState } from "react";
import { useAppContext } from "@/hooks/use-app-context";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EditProfileForm } from "@/components/dashboard/profile/edit-profile-form";
import { ChangePasswordForm } from "@/components/dashboard/profile/change-password-form";

export default function ProfilePage() {
  const { user } = useAppContext();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  return (
    <>
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            My Profile
          </h1>
          <p className="text-muted-foreground">
            Manage your account settings and personal information.
          </p>
        </div>
        <Button onClick={() => setIsEditModalOpen(true)}>Edit Profile</Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 flex flex-col gap-6">
          <Card>
            <CardContent className="pt-6 flex flex-col items-center text-center gap-2">
              <Avatar className="h-24 w-24 mb-2">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <p className="text-sm text-muted-foreground">941.783.7961 x4</p>
              <p className="text-sm text-muted-foreground">Joined on: Jan 15, 2024</p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
           <Card>
            <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your personal details and contact information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="first-name">First Name</Label>
                        <Input id="first-name" defaultValue={user.name.split(" ")[0]} readOnly />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="last-name">Last Name</Label>
                        <Input id="last-name" defaultValue={user.name.split(" ").slice(1).join(" ")} readOnly />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" defaultValue={user.email} readOnly />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" defaultValue="941.783.7961 x4" readOnly />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input id="dob" type="date" readOnly />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" defaultValue="Not provided" readOnly />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea id="bio" defaultValue="No bio provided" readOnly rows={3} />
                </div>
            </CardContent>
           </Card>
           
           <Card>
            <CardHeader>
                <CardTitle>Account Security</CardTitle>
                <CardDescription>Manage your account security settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                        <p className="text-sm font-medium">Password</p>
                        <p className="text-xs text-muted-foreground">Last updated over a year ago</p>
                    </div>
                    <Button variant="outline" onClick={() => setIsPasswordModalOpen(true)}>Change Password</Button>
                </div>
            </CardContent>
           </Card>
        </div>
      </div>
    </div>
    <EditProfileForm 
        isOpen={isEditModalOpen}
        setIsOpen={setIsEditModalOpen}
        user={user}
    />
    <ChangePasswordForm
        isOpen={isPasswordModalOpen}
        setIsOpen={setIsPasswordModalOpen}
    />
    </>
  );
}
