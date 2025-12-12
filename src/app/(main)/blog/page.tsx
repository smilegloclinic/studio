

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { blogPosts } from "@/lib/data";

export default function BlogPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight font-headline">
          From the ClinicFlow Blog
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Stay up to date with the latest news, articles, and resources from our team of experts.
        </p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden flex flex-col">
                <Link href={`/blog/${post.id}`} className="block">
                    <Image
                        src={post.image.imageUrl}
                        alt={post.title}
                        width={600}
                        height={340}
                        data-ai-hint={post.image.imageHint}
                        className="w-full object-cover aspect-video"
                    />
                </Link>
                <CardHeader>
                    <CardTitle>
                        <Link href={`/blog/${post.id}`}>{post.title}</Link>
                    </CardTitle>
                    <CardDescription>
                      By {post.author} on {post.date}
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-muted-foreground line-clamp-3">
                      {post.content}
                    </p>
                </CardContent>
                <div className="p-6 pt-0">
                    <Button variant="link" className="px-0 h-auto" asChild>
                      <Link href={`/blog/${post.id}`}>Read More</Link>
                    </Button>
                </div>
            </Card>
        ))}
      </div>
    </main>
  );
}
