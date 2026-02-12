'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generatePrompt } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Palette, RefreshCw, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  theme: z.string().min(2, {
    message: 'Theme must be at least 2 characters.',
  }),
});

export default function ArtPromptClient() {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [submittedTheme, setSubmittedTheme] = useState('');
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      theme: '',
    },
  });

  const handleGenerate = async (theme: string) => {
    setIsLoading(true);
    setPrompt('');
    setSubmittedTheme(theme);

    const result = await generatePrompt(theme);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
      setPrompt('');
    } else if (result.prompt) {
      setPrompt(result.prompt);
    }
    setIsLoading(false);
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    handleGenerate(values.theme);
  };

  const onRefresh = () => {
    if (submittedTheme) {
      handleGenerate(submittedTheme);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-2xl text-center">
        <h1 className="flex items-center justify-center gap-4 text-4xl font-bold tracking-tight text-primary font-headline sm:text-5xl md:text-6xl">
          <Palette className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14" />
          ArtfulPrompt
        </h1>
        <p className="mt-4 text-lg text-foreground/80">
          Unleash your creativity. Enter a theme and let AI generate a unique art prompt for you.
        </p>
      </div>

      <div className="mt-10 w-full max-w-lg">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start space-x-2">
            <FormField
              control={form.control}
              name="theme"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Input placeholder="e.g., enchanted forest, cyberpunk city" {...field} className="h-12 text-base" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="h-12 bg-accent text-accent-foreground hover:bg-accent/90">
              <Wand2 className="mr-2" />
              Generate
            </Button>
          </form>
        </Form>
      </div>

      {(isLoading || prompt) && (
        <div className="mt-10 w-full max-w-2xl">
          <Card className="relative animate-in fade-in-50 duration-500 border-primary/20 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-primary">
                <span>Your Art Prompt</span>
                {prompt && !isLoading && (
                  <Button variant="ghost" size="icon" onClick={onRefresh} disabled={isLoading} aria-label="Refresh prompt">
                    <RefreshCw className="h-5 w-5" />
                  </Button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex min-h-[10rem] items-center justify-center p-6">
              {isLoading ? (
                <div className="flex items-center space-x-2 text-foreground/80">
                  <RefreshCw className="h-5 w-5 animate-spin" />
                  <span>Generating...</span>
                </div>
              ) : (
                <p className="text-center text-xl leading-relaxed text-foreground">{prompt}</p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </main>
  );
}
