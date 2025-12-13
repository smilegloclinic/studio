
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContentClient } from "@/components/dashboard/content/content-client";
import { useEffect, useState } from "react";
import type { BlogPost } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export default function ContentPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchPosts() {
      setIsLoading(true);
      try {
        const response = await fetch('/api/blog');
        const result = await response.json();
        if (result.success) {
          setPosts(result.data);
        } else {
          toast({
            title: "Error",
            description: "Failed to fetch blog posts.",
            variant: "destructive",
          });
        }
      } catch (error) {
        toast({
          title: "Error",
          description: "An unexpected error occurred.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    }
    fetchPosts();
  }, [toast]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Content Management
          </h1>
          <p className="text-muted-foreground">
            Create and manage blogs and announcements.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/blog/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Post
          </Link>
        </Button>
      </div>

      <ContentClient />

      <Card>
        <CardHeader>
          <CardTitle>Published Posts</CardTitle>
          <CardDescription>
            A list of all published blog posts.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-8">
          {isLoading ? (
            <div className="flex justify-center items-center h-48">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : posts.length > 0 ? (
            posts.map((post) => (
              <div key={post.id} className="flex flex-col sm:flex-row items-start gap-6 p-4 border rounded-lg">
                <Image
                  src={post.image.imageUrl}
                  alt={post.title}
                  width={200}
                  height={150}
                  data-ai-hint={post.image.imageHint}
                  className="rounded-md object-cover aspect-[4/3]"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{post.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    By {post.author} on {post.date}
                  </p>
                  <p className="text-sm text-foreground line-clamp-3">
                      {post.content}
                  </p>
                  <Button variant="link" className="px-0 h-auto mt-2" asChild>
                    <Link href={`/blog/${post.id}`}>Read More</Link>
                  </Button>
                </div>
                <Button variant="outline" size="sm" asChild>
                   <Link href={`/dashboard/blog/edit/${post.id}`}>Edit</Link>
                </Button>
              </div>
            ))
          ) : (
            <p className="text-center text-muted-foreground py-12">No posts found.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
