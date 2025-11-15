"use client";

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// Demo paste data
const demoPaste = {
  id: "demo",
  title: "React Hook for API Calls",
  content: `import { useState, useEffect } from 'react';

// Custom hook for API calls with loading and error states
export function useApi(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url, {
          headers: {
            'Content-Type': 'application/json',
            ...options.headers,
          },
          ...options,
        });
        
        if (!response.ok) {
          throw new Error(\`HTTP error! status: \${response.status}\`);
        }
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}

// Usage example:
// const { data, loading, error } = useApi('/api/users');`,
  language: "javascript",
  isPublic: true,
  createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  user: {
    id: "demo-user",
    name: "Demo User"
  }
};

export const DemoContents = () => {
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);
  const [showRaw, setShowRaw] = useState(false);

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(demoPaste.content);
      setCopiedToClipboard(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopiedToClipboard(false), 2000);
    } catch (error) {
      toast.error("Failed to copy to clipboard");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-blue-600">
            Paste, Link, & Send
          </Link>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
              📖 Demo Mode
            </Badge>
            <Button variant="outline" asChild>
              <Link href="/login">Sign Up to Create Your Own</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Demo Notice */}
      <div className="bg-blue-50 border-b border-blue-200">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-center gap-2 text-blue-800 text-sm">
            <span>🎉</span>
            <span>This is a live demo of Paste, Link, & Send! Try the features below.</span>
            <Link href="/login" className="underline font-medium">
              Sign up to create your own pastes
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Card className="w-full max-w-4xl mx-auto">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              <div className="flex-1">
                <CardTitle className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                  <span className="break-words">{demoPaste.title}</span>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="outline">{demoPaste.language}</Badge>
                    <Badge variant="default">Public</Badge>
                    <Badge variant="secondary">Demo</Badge>
                  </div>
                </CardTitle>
                <CardDescription className="mt-2">
                  Created by {demoPaste.user.name} • {" "}
                  {formatDistanceToNow(demoPaste.createdAt, { addSuffix: true })}
                  {" • "}
                  <span className="text-green-600">Never expires</span>
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleCopyToClipboard}
                  className="text-xs sm:text-sm"
                >
                  {copiedToClipboard ? "Copied!" : "Copy Code"}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowRaw(!showRaw)}
                  className="text-xs sm:text-sm"
                >
                  {showRaw ? "Highlighted" : "Raw Text"}
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <Separator />
          
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Content Display */}
              <div className="relative">
                {showRaw ? (
                  <pre className="bg-gray-50 border rounded-lg p-4 overflow-x-auto text-sm font-mono">
                    <code>{demoPaste.content}</code>
                  </pre>
                ) : (
                  <div className="border rounded-lg overflow-x-auto">
                    <SyntaxHighlighter
                      language="javascript"
                      style={vscDarkPlus}
                      showLineNumbers={true}
                      wrapLongLines={false}
                      customStyle={{
                        margin: 0,
                        borderRadius: "0.5rem",
                      }}
                    >
                      {demoPaste.content}
                    </SyntaxHighlighter>
                  </div>
                )}
              </div>

              {/* Metadata */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                <div>
                  <strong>Characters:</strong> {demoPaste.content.length.toLocaleString()}
                </div>
                <div>
                  <strong>Lines:</strong> {demoPaste.content.split("\n").length.toLocaleString()}
                </div>
                <div>
                  <strong>Language:</strong> {demoPaste.language}
                </div>
              </div>

              {/* Demo Features Showcase */}
              <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">✨ What you just experienced:</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span><strong>Syntax Highlighting:</strong> Beautiful code formatting for JavaScript</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span><strong>Copy to Clipboard:</strong> One-click copying functionality</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span><strong>Raw Text Toggle:</strong> Switch between highlighted and plain text</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span><strong>Metadata Display:</strong> Character count, lines, and language info</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span><strong>Responsive Design:</strong> Works perfectly on mobile and desktop</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span><strong>Clean URLs:</strong> Shareable links for easy collaboration</span>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="text-center mt-8 p-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg text-white">
                <h3 className="text-xl font-bold mb-2">Ready to create your own pastes?</h3>
                <p className="mb-4 opacity-90">
                  Sign up now to start sharing your code, notes, and text with the world!
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/login">Sign Up for Free</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                    <Link href="/">Back to Home</Link>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};