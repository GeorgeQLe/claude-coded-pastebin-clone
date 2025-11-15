"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";

import { useTRPC } from "@/trpc/client";

type PasteEditContentsProps = {
  userId: string;
  pasteId: string;
  currentUser: any;
};

const pasteEditFormSchema = z.object({
  title: z.string().optional(),
  content: z.string().min(1, "Content cannot be empty"),
  language: z.string(),
  isPublic: z.boolean(),
  expiresAt: z.string().optional(),
});

type PasteEditFormValues = z.infer<typeof pasteEditFormSchema>;

const LANGUAGE_OPTIONS = [
  { value: "text", label: "Plain Text" },
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
  { value: "c", label: "C" },
  { value: "csharp", label: "C#" },
  { value: "php", label: "PHP" },
  { value: "ruby", label: "Ruby" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "sql", label: "SQL" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "json", label: "JSON" },
  { value: "xml", label: "XML" },
  { value: "yaml", label: "YAML" },
  { value: "markdown", label: "Markdown" },
  { value: "bash", label: "Bash" },
];

const EXPIRATION_OPTIONS = [
  { value: "never", label: "Never" },
  { value: "1h", label: "1 Hour" },
  { value: "24h", label: "24 Hours" },
  { value: "7d", label: "7 Days" },
  { value: "30d", label: "30 Days" },
];

export function PasteEditContents({ userId, pasteId, currentUser }: PasteEditContentsProps) {
  const router = useRouter();
  const trpc = useTRPC();

  const { data: paste, isLoading, error } = useQuery(
    trpc.paste.getByUserAndPasteId.queryOptions({
      userId,
      pasteId,
    })
  );

  const updatePasteMutation = useMutation(
    trpc.paste.update.mutationOptions({
      onSuccess: (updatedPaste) => {
        toast.success("Paste updated successfully!");
        router.push(`/${updatedPaste.userId}/${updatedPaste.id}`);
      },
      onError: (error) => {
        toast.error(error.message || "Failed to update paste");
      },
    })
  );

  const form = useForm<PasteEditFormValues>({
    resolver: zodResolver(pasteEditFormSchema),
    defaultValues: {
      title: "",
      content: "",
      language: "text",
      isPublic: true,
      expiresAt: "never",
    },
  });

  // Update form when paste data loads
  React.useEffect(() => {
    if (paste) {
      form.reset({
        title: paste.title || "",
        content: paste.content,
        language: paste.language || "text",
        isPublic: paste.isPublic,
        expiresAt: paste.expiresAt ? "custom" : "never", // Simplified for now
      });
    }
  }, [paste, form]);

  const contentValue = form.watch("content");
  const characterCount = contentValue?.length || 0;
  const lineCount = contentValue?.split("\n").length || 0;

  const calculateExpirationDate = (expirationString: string): Date | undefined => {
    if (!expirationString || expirationString === "never") return undefined;
    
    const now = new Date();
    const [amount, unit] = [parseInt(expirationString.slice(0, -1)), expirationString.slice(-1)];
    
    switch (unit) {
      case "h":
        return new Date(now.getTime() + amount * 60 * 60 * 1000);
      case "d":
        return new Date(now.getTime() + amount * 24 * 60 * 60 * 1000);
      default:
        return undefined;
    }
  };

  const onSubmit = async (values: PasteEditFormValues) => {
    if (!paste) return;
    
    try {
      await updatePasteMutation.mutateAsync({
        id: paste.id,
        title: values.title || undefined,
        content: values.content,
        language: values.language,
        isPublic: values.isPublic,
        expiresAt: calculateExpirationDate(values.expiresAt || "never"),
      });
    } catch (error) {
      // Error handled in mutation
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        <div className="container mx-auto px-4 py-8">
          <Card className="w-full max-w-4xl mx-auto">
            <CardHeader>
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-48" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error || !paste) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        <div className="container mx-auto px-4 py-8">
          <Card className="w-full max-w-4xl mx-auto">
            <CardContent className="pt-6">
              <Alert>
                <AlertDescription>
                  {error?.message || "Failed to load paste for editing. It may not exist or you may not have permission to edit it."}
                </AlertDescription>
              </Alert>
              <div className="mt-4">
                <Button variant="outline" onClick={() => router.back()}>
                  Go Back
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Check if user owns the paste
  if (paste.userId !== currentUser.id) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        <div className="container mx-auto px-4 py-8">
          <Card className="w-full max-w-4xl mx-auto">
            <CardContent className="pt-6">
              <Alert>
                <AlertDescription>
                  You don't have permission to edit this paste.
                </AlertDescription>
              </Alert>
              <div className="mt-4">
                <Button variant="outline" asChild>
                  <Link href={`/${paste.userId}/${paste.id}`}>View Paste</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-blue-600">
            Paste, Link, & Send
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
              <Link href={`/${paste.userId}/${paste.id}`}>Cancel</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Card className="w-full max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Edit Paste
              <div className="flex gap-2 text-sm font-normal text-muted-foreground">
                <Badge variant="outline">{lineCount} lines</Badge>
                <Badge variant="outline">{characterCount} characters</Badge>
              </div>
            </CardTitle>
            <CardDescription>
              Make changes to your paste content and settings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Title */}
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Give your paste a title..."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Content */}
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste your text or code here..."
                          className="min-h-[300px] font-mono"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        This is the main content of your paste
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Settings Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Language */}
                  <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Language</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {LANGUAGE_OPTIONS.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Expiration */}
                  <FormField
                    control={form.control}
                    name="expiresAt"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Expiration</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select expiration" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {EXPIRATION_OPTIONS.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Public/Private */}
                  <FormField
                    control={form.control}
                    name="isPublic"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-sm">
                            {field.value ? "Public" : "Private"}
                          </FormLabel>
                          <FormDescription className="text-xs">
                            {field.value ? "Anyone with the link can view" : "Only you can view"}
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                {/* Submit Buttons */}
                <div className="flex justify-end gap-2">
                  <Button variant="outline" asChild>
                    <Link href={`/${paste.userId}/${paste.id}`}>Cancel</Link>
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={updatePasteMutation.isPending || !form.formState.isValid}
                    className="w-full md:w-auto"
                  >
                    {updatePasteMutation.isPending ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}