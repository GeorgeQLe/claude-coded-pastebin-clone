"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

import { useTRPC } from "@/trpc/client";

const pasteFormSchema = z.object({
  title: z.string().optional(),
  content: z.string().min(1, "Content cannot be empty"),
  language: z.string(),
  isPublic: z.boolean(),
  expiresAt: z.string().optional(),
});

type PasteFormValues = z.infer<typeof pasteFormSchema>;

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

export function PasteForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const trpc = useTRPC();
  const createPasteMutation = useMutation(
    trpc.paste.create.mutationOptions({
      onSuccess: (paste) => {
        toast.success("Paste created successfully!");
        router.push(`/${paste.userId}/${paste.id}`);
      },
      onError: (error) => {
        toast.error(error.message || "Failed to create paste");
      },
    })
  );

  const form = useForm<PasteFormValues>({
    resolver: zodResolver(pasteFormSchema),
    defaultValues: {
      title: "",
      content: "",
      language: "text",
      isPublic: true,
      expiresAt: "never",
    },
  });

  const contentValue = form.watch("content");
  const characterCount = contentValue.length;
  const lineCount = contentValue.split("\n").length;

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

  const onSubmit = async (values: PasteFormValues) => {
    setIsSubmitting(true);
    
    try {
      await createPasteMutation.mutateAsync({
        title: values.title || undefined,
        content: values.content,
        language: values.language,
        isPublic: values.isPublic,
        expiresAt: calculateExpirationDate(values.expiresAt || "never"),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Create New Paste
          <div className="flex gap-2 text-sm font-normal text-muted-foreground">
            <Badge variant="outline">{lineCount} lines</Badge>
            <Badge variant="outline">{characterCount} characters</Badge>
          </div>
        </CardTitle>
        <CardDescription>
          Share your text or code with others by creating a paste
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

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button 
                type="submit" 
                disabled={isSubmitting || !form.formState.isValid}
                className="w-full md:w-auto"
              >
                {isSubmitting ? "Creating..." : "Create Paste"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}