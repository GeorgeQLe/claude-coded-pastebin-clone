"use client";

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { useMutation, useQuery } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SignoutButton } from "@/components/auth/signout-button";

import { useTRPC } from "@/trpc/client";

export const DashboardContents = () => {
  const [page, setPage] = useState(0);
  const limit = 20;
  
  const trpc = useTRPC();
  const { data: pastes, isLoading, error, refetch } = useQuery(
    trpc.paste.getUserPastes.queryOptions({
      limit,
      offset: page * limit,
    })
  );

  const deletePasteMutation = useMutation(
    trpc.paste.delete.mutationOptions({
      onSuccess: () => {
        refetch();
      },
    })
  );

  const handleDeletePaste = async (pasteId: string) => {
    if (confirm("Are you sure you want to delete this paste? This action cannot be undone.")) {
      try {
        await deletePasteMutation.mutateAsync({ id: pasteId });
      } catch (error) {
        console.error("Failed to delete paste:", error);
      }
    }
  };

  const truncateContent = (content: string, maxLength = 100) => {
    return content.length > maxLength ? content.substring(0, maxLength) + "..." : content;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        {/* Header */}
        <header className="border-b bg-white">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-blue-600">
              Paste, Link, & Send
            </Link>
            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/home">Create New Paste</Link>
              </Button>
              <SignoutButton />
            </div>
          </div>
        </header>

        {/* Loading State */}
        <main className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-96" />
          </div>
          
          <Card>
            <CardContent className="pt-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex justify-between items-center py-4 border-b last:border-b-0">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-48" />
                    <Skeleton className="h-3 w-96" />
                  </div>
                  <Skeleton className="h-8 w-16" />
                </div>
              ))}
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        <header className="border-b bg-white">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-blue-600">
              Paste, Link, & Send
            </Link>
            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/home">Create New Paste</Link>
              </Button>
              <SignoutButton />
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <Alert>
            <AlertDescription>
              Failed to load your pastes. Please try refreshing the page.
            </AlertDescription>
          </Alert>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <Link href="/" className="text-xl font-bold text-blue-600">
            Paste, Link, & Send
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Button variant="outline" asChild size="sm" className="text-xs sm:text-sm">
              <Link href="/home">Create New Paste</Link>
            </Button>
            <SignoutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            My Pastes
          </h1>
          <p className="text-gray-600">
            Manage and view all your pastes in one place.
          </p>
        </div>

        {!pastes || pastes.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="space-y-4">
                <div className="text-gray-500">
                  You haven't created any pastes yet.
                </div>
                <Button asChild>
                  <Link href="/home">Create Your First Paste</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                Your Pastes
                <Badge variant="outline">{pastes.length} paste{pastes.length !== 1 ? 's' : ''}</Badge>
              </CardTitle>
              <CardDescription>
                Click on any paste to view it or manage its settings.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="min-w-[150px]">Title</TableHead>
                      <TableHead className="w-[300px]">Content Preview</TableHead>
                      <TableHead className="min-w-[100px]">Language</TableHead>
                      <TableHead className="min-w-[80px]">Visibility</TableHead>
                      <TableHead className="min-w-[120px]">Created</TableHead>
                      <TableHead className="min-w-[140px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                <TableBody>
                  {pastes.map((paste) => {
                    const isExpired = paste.expiresAt && new Date(paste.expiresAt) < new Date();
                    
                    return (
                      <TableRow key={paste.id}>
                        <TableCell className="font-medium">
                          <Link 
                            href={`/${paste.userId}/${paste.id}`}
                            className="text-blue-600 hover:underline"
                          >
                            {paste.title || "Untitled Paste"}
                          </Link>
                          {isExpired && <Badge variant="destructive" className="ml-2">Expired</Badge>}
                        </TableCell>
                        <TableCell className="w-[300px]">
                          <div className="truncate">
                            <code className="text-xs text-gray-600 break-all">
                              {truncateContent(paste.content, 80)}
                            </code>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{paste.language}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={paste.isPublic ? "default" : "secondary"}>
                            {paste.isPublic ? "Public" : "Private"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {formatDistanceToNow(new Date(paste.createdAt), { addSuffix: true })}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                            <Button variant="outline" size="sm" asChild className="text-xs">
                              <Link href={`/${paste.userId}/${paste.id}`}>View</Link>
                            </Button>
                            <Button variant="outline" size="sm" asChild className="text-xs">
                              <Link href={`/${paste.userId}/${paste.id}/edit`}>Edit</Link>
                            </Button>
                            <Button 
                              variant="destructive" 
                              size="sm"
                              onClick={() => handleDeletePaste(paste.id)}
                              disabled={deletePasteMutation.isPending}
                              className="text-xs"
                            >
                              Delete
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
                </Table>
              </div>

              {/* Pagination placeholder - can be implemented later */}
              {pastes.length === limit && (
                <div className="mt-4 text-center">
                  <Button 
                    variant="outline" 
                    onClick={() => setPage(page + 1)}
                  >
                    Load More
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};