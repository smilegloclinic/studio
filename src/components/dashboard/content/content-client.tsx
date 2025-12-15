
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  generateBlogTopicSuggestions,
  GenerateBlogTopicSuggestionsInput,
  GenerateBlogTopicSuggestionsOutput,
} from '@/ai/flows/generate-blog-topic-suggestions';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2, Wand2, Lightbulb } from 'lucide-react';

const formSchema = z.object({
  clinicType: z.enum(['Dental', 'Skin', 'Hair']),
  keywords: z.string().min(3, 'Please enter at least 3 characters.'),
});

export function ContentClient() {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clinicType: 'Dental',
      keywords: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setSuggestions([]);
    try {
      const result: GenerateBlogTopicSuggestionsOutput = await generateBlogTopicSuggestions(values);
      setSuggestions(result.suggestions);
    } catch (error) {
      console.error('Error generating suggestions:', error);
      toast({
        title: "Error",
        description: "Failed to generate suggestions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
            <Bot className="w-6 h-6" />
            <CardTitle>AI Topic Suggester</CardTitle>
        </div>
        <CardDescription>
          Generate engaging blog topic ideas for patient education using AI.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid gap-6">
            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="clinicType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Clinic Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a clinic type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Dental">Dental</SelectItem>
                        <SelectItem value="Skin">Skin</SelectItem>
                        <SelectItem value="Hair">Hair</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="keywords"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Keywords</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., teeth whitening, cosmetic" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {loading && (
              <div className="flex items-center justify-center p-8">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">Generating ideas...</p>
              </div>
            )}

            {suggestions.length > 0 && (
                <div>
                    <h3 className="font-semibold mb-4 flex items-center gap-2"><Lightbulb className="w-5 h-5 text-yellow-500" /> Suggested Topics:</h3>
                    <div className="grid gap-3">
                        {suggestions.map((suggestion, index) => (
                            <div key={index} className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg">
                                <span className="text-primary font-bold">{index + 1}.</span>
                                <p className="text-sm">{suggestion}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate Topics
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
