
"use client";

import { BlogPostEditor } from "@/components/dashboard/blog/blog-post-editor";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function NewPostPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleSave = async (postData: any) => {
    try {
      const response = await fetch('/api/blog', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        throw new Error('Failed to create post');
      }

      toast({
        title: "Blog Post Created",
        description: "Your new blog post has been saved successfully.",
      });

      router.push('/dashboard/content');
    } catch (error) {
      toast({
        title: "Error",
        description: "There was a problem saving your post. Please try again.",
        variant: "destructive",
      });
      console.error(error);
    }
  };
  
  return (
      <BlogPostEditor onSave={handleSave} />
  );
}
