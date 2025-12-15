
"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Loader2, PlusCircle, MoreHorizontal, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

// Mock interface, will be replaced by a model later
interface ITag {
  _id: string;
  name: string;
  slug: string;
  createdAt: string;
}

export default function TagsPage() {
  const [tags, setTags] = useState<ITag[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newTagName, setNewTagName] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  const generateSlug = (name: string) => {
    return name
        .toLowerCase()
        .replace(/ /g, '-')
        .replace(/[^\w-]+/g, '');
  };

  // Mock fetching function
  const fetchTags = async () => {
    setIsLoading(true);
    // In a real app, this would be an API call
    setTimeout(() => {
       if (tags.length === 0) {
         setTags([
            { _id: "1", name: "Teeth Whitening", slug: "teeth-whitening", createdAt: new Date().toISOString() },
            { _id: "2", name: "Cosmetic Dentistry", slug: "cosmetic-dentistry", createdAt: new Date().toISOString() },
         ]);
       }
       setIsLoading(false);
    }, 1000);
  };

  useEffect(() => {
    fetchTags();
  }, []);

  const handleAddTag = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTagName.trim()) {
      toast({ title: "Error", description: "Tag name cannot be empty.", variant: "destructive" });
      return;
    }
    setIsAdding(true);
    // Mock adding a tag
    setTimeout(() => {
        const newTag: ITag = {
            _id: Date.now().toString(),
            name: newTagName,
            slug: generateSlug(newTagName),
            createdAt: new Date().toISOString()
        };
        setTags(prev => [newTag, ...prev]);
        toast({ title: "Success", description: "Tag added successfully." });
        setNewTagName("");
        setIsAdding(false);
    }, 500);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Add New Tag</CardTitle>
            <CardDescription>Create a new tag for your blog posts.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddTag} className="space-y-4">
              <div className="space-y-2">
                <Input
                  id="tag-name"
                  placeholder="e.g., Dental Health"
                  value={newTagName}
                  onChange={(e) => setNewTagName(e.target.value)}
                  disabled={isAdding}
                />
                 <p className="text-xs text-muted-foreground">The name is how it appears on your site.</p>
              </div>
              <Button type="submit" disabled={isAdding}>
                {isAdding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                Add New Tag
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>All Tags</CardTitle>
            <CardDescription>Manage your existing blog post tags.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Slug</TableHead>
                    <TableHead>Date Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tags.length > 0 ? (
                    tags.map((tag) => (
                      <TableRow key={tag._id}>
                        <TableCell className="font-medium">{tag.name}</TableCell>
                        <TableCell>{tag.slug}</TableCell>
                        <TableCell>{format(new Date(tag.createdAt), "PPP")}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" /> Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="h-24 text-center">
                        No tags found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
