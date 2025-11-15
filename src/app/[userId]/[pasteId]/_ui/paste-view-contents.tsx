"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";

import { useTRPC } from "@/trpc/client";

type PasteViewContentsProps = {
  userId: string;
  pasteId: string;
  currentUser: { id: string; name: string; email: string } | null;
};

// Language mapping for syntax highlighter
const getHighlighterLanguage = (language: string): string => {
  const languageMap: Record<string, string> = {
    javascript: "javascript",
    typescript: "typescript",
    python: "python",
    java: "java",
    cpp: "cpp",
    c: "c",
    csharp: "csharp",
    php: "php",
    ruby: "ruby",
    go: "go",
    rust: "rust",
    sql: "sql",
    html: "html",
    css: "css",
    json: "json",
    xml: "xml",
    yaml: "yaml",
    markdown: "markdown",
    bash: "bash",
    text: "text",
  };
  
  return languageMap[language] || "text";
};

export const PasteViewContents = ({ userId, pasteId, currentUser }: PasteViewContentsProps) => {
  const router = useRouter();
  const trpc = useTRPC();
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);
  const [showRaw, setShowRaw] = useState(false);

  const { data: paste, isLoading, error } = useQuery(
    trpc.paste.getByUserAndPasteId.queryOptions({
      userId,
      pasteId,
    })
  );

  const handleCopyToClipboard = async () => {
    if (!paste?.content) return;

    try {
      await navigator.clipboard.writeText(paste.content);
      setCopiedToClipboard(true);
      setTimeout(() => setCopiedToClipboard(false), 2000);
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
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

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        <div className="container mx-auto px-4 py-8">
          <Card className="w-full max-w-4xl mx-auto">
            <CardContent className="pt-6">
              <Alert>
                <AlertDescription>
                  {error.message || "Failed to load paste. It may not exist or may have expired."}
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

  if (!paste) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        <div className="container mx-auto px-4 py-8">
          <Card className="w-full max-w-4xl mx-auto">
            <CardContent className="pt-6">
              <Alert>
                <AlertDescription>
                  This paste could not be found. It may have been deleted or never existed.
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

  const isExpired = paste.expiresAt && new Date(paste.expiresAt) < new Date();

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
              <Link href="/home">Create New Paste</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Card className="w-full max-w-4xl mx-auto">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              <div className="flex-1">
                <CardTitle className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                  <span className="break-words">{paste.title || "Untitled Paste"}</span>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="outline">{paste.language}</Badge>
                    {!paste.isPublic && <Badge variant="secondary">Private</Badge>}
                    {isExpired && <Badge variant="destructive">Expired</Badge>}
                  </div>
                </CardTitle>
                <CardDescription className="mt-2">
                  Created by {paste.user?.name || "Anonymous"} •{" "}
                  {formatDistanceToNow(new Date(paste.createdAt), { addSuffix: true })}
                  {paste.expiresAt && (
                    <span>
                      {" • "}
                      {isExpired
                        ? "Expired"
                        : `Expires ${formatDistanceToNow(new Date(paste.expiresAt), { addSuffix: true })}`}
                    </span>
                  )}
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleCopyToClipboard}
                  className="text-xs sm:text-sm"
                >
                  {copiedToClipboard ? "Copied!" : "Copy"}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowRaw(!showRaw)}
                  className="text-xs sm:text-sm"
                >
                  {showRaw ? "Highlighted" : "Raw"}
                </Button>
                {currentUser && paste?.userId === currentUser.id && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    asChild
                    className="text-xs sm:text-sm"
                  >
                    <Link href={`/${paste.userId}/${paste.id}/edit`}>Edit</Link>
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          
          <Separator />
          
          <CardContent className="pt-6">
            {isExpired ? (
              <Alert>
                <AlertDescription>
                  This paste has expired and is no longer available.
                </AlertDescription>
              </Alert>
            ) : (
              <div className="space-y-4">
                {/* Content Display */}
                <div className="relative">
                  {showRaw ? (
                    <pre className="bg-gray-50 border rounded-lg p-4 overflow-x-auto text-sm font-mono">
                      <code>{paste.content}</code>
                    </pre>
                  ) : (
                    <div className="border rounded-lg overflow-x-auto">
                      <SyntaxHighlighter
                        language={getHighlighterLanguage(paste.language || "text")}
                        style={vscDarkPlus}
                        showLineNumbers={true}
                        wrapLongLines={false}
                        customStyle={{
                          margin: 0,
                          borderRadius: "0.5rem",
                        }}
                      >
                        {paste.content}
                      </SyntaxHighlighter>
                    </div>
                  )}
                </div>

                {/* Metadata */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                  <div>
                    <strong>Characters:</strong> {paste.content.length.toLocaleString()}
                  </div>
                  <div>
                    <strong>Lines:</strong> {paste.content.split("\n").length.toLocaleString()}
                  </div>
                  <div>
                    <strong>Language:</strong> {paste.language}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};