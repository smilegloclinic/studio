
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileText, SprayCan, Tooth, Bone, Wind } from "lucide-react";

type FormType = "skin" | "dental" | "orthodontics" | "hair";

interface SelectFormTypeDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onFormSelect: (formType: FormType) => void;
}

const formTypes: { id: FormType; label: string; icon: React.ElementType }[] = [
  { id: "skin", label: "Skin / Aesthetic", icon: SprayCan },
  { id: "dental", label: "General Dental", icon: Tooth },
  { id: "orthodontics", label: "Orthodontics", icon: Bone },
  { id: "hair", label: "Hair", icon: Wind },
];

export function SelectFormTypeDialog({ isOpen, setIsOpen, onFormSelect }: SelectFormTypeDialogProps) {
  
  const handleSelect = (formType: FormType) => {
    onFormSelect(formType);
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Select Form Type</DialogTitle>
          <DialogDescription>
            Choose the type of consultation form you want to create.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
          {formTypes.map(({ id, label, icon: Icon }) => (
             <Button key={id} variant="outline" className="h-20 flex-col gap-2" onClick={() => handleSelect(id)}>
                <Icon className="h-6 w-6 text-primary" />
                <span>{label}</span>
             </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
