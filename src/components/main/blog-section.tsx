
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { blogPosts } from "@/lib/data";

export function BlogSection() {
  return (
    <section id="blog" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
              From Our Blog
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Latest News and Updates
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Stay up to date with the latest news, articles, and resources from our team of experts.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-2 mt-12">
          {blogPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden">
                <Link href={`/blog/${post.id}`}>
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
                <CardContent>
                  <p className="text-muted-foreground line-clamp-3">
                    {post.content}
                  </p>
                  <Button variant="link" className="px-0 h-auto mt-4" asChild>
                    <Link href={`/blog/${post.id}`}>Read More</Link>
                  </Button>
                </CardContent>
              </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
