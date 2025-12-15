
"use client";

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IBlogPost } from "@/models/BlogPost";
import { ContentClient } from "../content/content-client";
import { Save, Trash2, Upload, Loader2 } from "lucide-react";
import Image from "next/image";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { users } from "@/lib/data";
import { ICategory } from "@/models/Category";
import { useToast } from "@/hooks/use-toast";

const blogPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  author: z.string().min(1, "Author is required"),
  category: z.string().min(1, "Category is required"),
  tags: z.string().optional(),
});

type BlogPostFormValues = z.infer<typeof blogPostSchema>;

interface BlogPostEditorProps {
  post?: IBlogPost;
  onSave: (data: Partial<IBlogPost>) => void;
  isSaving?: boolean;
}

export function BlogPostEditor({ post, onSave, isSaving }: BlogPostEditorProps) {
  const router = useRouter();
  const { toast } = useToast();
  const isEditMode = !!post;
  const authors = users.filter(u => u.role === 'Author' || u.role === 'Admin');

  const [categories, setCategories] = useState<ICategory[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/blog/categories");
        const result = await response.json();
        if (result.success) {
          setCategories(result.data);
        } else {
          toast({ title: "Error", description: "Failed to load categories.", variant: "destructive" });
        }
      } catch (error) {
        toast({ title: "Error", description: "An error occurred while fetching categories.", variant: "destructive" });
      } finally {
        setIsLoadingCategories(false);
      }
    };
    fetchCategories();
  }, [toast]);

  const form = useForm<BlogPostFormValues>({
    resolver: zodResolver(blogPostSchema),
    defaultValues: {
      title: post?.title || "",
      content: post?.content || "",
      author: post?.author || authors[0]?.name || "",
      category: post?.category || "",
      tags: post?.tags?.join(", ") || "",
    },
  });

  const onSubmit = (data: BlogPostFormValues) => {
    onSave({
      ...data,
      tags: data.tags ? data.tags.split(",").map(tag => tag.trim()) : [],
      date: post?.date || new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' }),
      image: post?.image || getPlaceholderImage('blog-post-1'), 
    });
  };

  return (
    <div className="flex flex-col gap-8">
       <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">
                    {isEditMode ? "Edit Post" : "Add New Post"}
                </h1>
                <p className="text-muted-foreground">
                    {isEditMode ? "Update your existing blog post." : "Create a new blog post for your audience."}
                </p>
            </div>
            <div className="flex gap-2">
                 <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
                <Button onClick={form.handleSubmit(onSubmit)} disabled={isSaving}>
                    {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    <Save className="mr-2 h-4 w-4" />
                    {isSaving ? "Saving..." : (isEditMode ? "Update Post" : "Publish Post")}
                </Button>
            </div>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Post Content</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Title</FormLabel>
                                    <FormControl>
                                    <Input placeholder="Your amazing blog post title" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="content"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Content</FormLabel>
                                    <FormControl>
                                    <Textarea
                                        placeholder="Write something incredible..."
                                        className="min-h-[400px]"
                                        {...field}
                                    />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </CardContent>
                    </Card>
                    <ContentClient />
                </form>
            </Form>
        </div>

        <div className="lg:col-span-1 space-y-8">
            <Card>
                 <CardHeader>
                    <CardTitle>Post Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <FormField
                        control={form.control}
                        name="author"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Author</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select an author" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {authors.map(author => (
                                            <SelectItem key={author.id} value={author.name}>{author.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div>
                        <Label>Status</Label>
                        <p className="text-sm text-muted-foreground p-2 bg-muted rounded-md">Published</p>
                    </div>
                     <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoadingCategories}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder={isLoadingCategories ? "Loading categories..." : "Select a category"} />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {categories.map(category => (
                                        <SelectItem key={category._id} value={category.name}>{category.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="tags"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Tags</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., whitening, cosmetic" {...field} />
                            </FormControl>
                            <FormDescription className="text-xs">
                                Separate tags with commas.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Featured Image</CardTitle>
                </CardHeader>
                <CardContent>
                     {post?.image && (
                        <div className="mb-4">
                           <Image
                            src={post.image.imageUrl}
                            alt={post.title}
                            width={300}
                            height={170}
                            className="w-full rounded-md object-cover aspect-video"
                           />
                        </div>
                     )}
                     <div className="flex items-center justify-center w-full">
                        <Label htmlFor="featured-image-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                            <p className="mb-2 text-sm text-center text-muted-foreground">Click to upload or drag & drop</p>
                            </div>
                            <Input id="featured-image-upload" type="file" className="hidden" />
                        </Label>
                    </div>
                </CardContent>
            </Card>
             {isEditMode && (
                <Card>
                    <CardHeader>
                        <CardTitle>Danger Zone</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Button variant="destructive" className="w-full">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Post
                        </Button>
                    </CardContent>
                </Card>
             )}
        </div>
      </div>
    </div>
  );
}
