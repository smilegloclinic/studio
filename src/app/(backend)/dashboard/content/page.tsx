
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Image from "next/image";
import { blogPosts } from "@/lib/data";
import { ContentClient } from "@/components/dashboard/content/content-client";

export default function ContentPage() {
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
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Post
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
          {blogPosts.map((post) => (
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
                 <Button variant="link" className="px-0 h-auto mt-2">Read More</Button>
              </div>
               <Button variant="outline" size="sm">Edit</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
