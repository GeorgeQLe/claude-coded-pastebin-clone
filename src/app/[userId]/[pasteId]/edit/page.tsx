import { notFound } from "next/navigation";
import { ErrorBoundary } from "react-error-boundary";
import { Suspense } from "react";

import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/trpc/server";
import { getSession, redirectToLogin } from "@/lib/auth";

import { PasteEditContents } from "./_ui/paste-edit-contents";

type PasteEditPageProps = {
  params: Promise<{
    userId: string;
    pasteId: string;
  }>;
};

const PasteEditPage = async ({ params }: PasteEditPageProps) => {
  const { userId, pasteId } = await params;
  
  // Validate that pasteId is a valid UUID
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(pasteId)) {
    notFound();
  }
  
  const session = await getSession();
  if (!session) redirectToLogin(`/${userId}/${pasteId}/edit`);
  
  const queryClient = getQueryClient();

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ErrorBoundary fallback={<div>There was an error loading this paste for editing</div>}>
        <Suspense fallback={<div>Loading paste editor...</div>}>
          <PasteEditContents 
            userId={userId} 
            pasteId={pasteId} 
            currentUser={session!.user}
          />
        </Suspense>
      </ErrorBoundary>
    </HydrationBoundary>
  );
};

export default PasteEditPage;