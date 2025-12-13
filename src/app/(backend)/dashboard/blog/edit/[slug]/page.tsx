
"use client";

import { BlogPostEditor } from "@/components/dashboard/blog/blog-post-editor";
import { useRouter, useParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { IBlogPost } from "@/models/BlogPost";
import { Loader2 } from "lucide-react";

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  const { toast } = useToast();

  const [post, setPost] = useState<IBlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      const fetchPost = async () => {
        try {
            setIsLoading(true);
            const response = await fetch(`/api/blog/${slug}`);
            const result = await response.json();
            if (result.success) {
                setPost(result.data);
            } else {
                toast({ title: "Error", description: "Failed to fetch post data.", variant: "destructive" });
            }
        } catch (error) {
             toast({ title: "Error", description: "An error occurred while fetching the post.", variant: "destructive" });
        } finally {
            setIsLoading(false);
        }
      };
      fetchPost();
    }
  }, [slug, toast]);

  const handleSave = async (postData: any) => {
    try {
      const response = await fetch(`/api/blog/${slug}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        throw new Error('Failed to update post');
      }

      toast({
        title: "Blog Post Updated",
        description: "Your blog post has been updated successfully.",
      });

      router.push('/dashboard/content');
    } catch (error) {
      toast({
        title: "Error",
        description: "There was a problem updating your post. Please try again.",
        variant: "destructive",
      });
      console.error(error);
    }
  };
  
  if(isLoading) {
    return (
        <div className="flex items-center justify-center h-full">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    )
  }
  
  if(!post) {
      return (
           <div className="flex items-center justify-center h-full">
              <p>Post not found.</p>
           </div>
      )
  }

  return (
      <BlogPostEditor post={post} onSave={handleSave} />
  );
}
