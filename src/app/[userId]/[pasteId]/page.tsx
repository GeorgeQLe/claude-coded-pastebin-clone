import { ErrorBoundary } from "react-error-boundary";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/trpc/server";
import { getSession } from "@/lib/auth";

import { PasteViewContents } from "./_ui/paste-view-contents";

type PasteViewPageProps = {
  params: Promise<{
    userId: string;
    pasteId: string;
  }>;
};

const PasteViewPage = async ({ params }: PasteViewPageProps) => {
  const { userId, pasteId } = await params;
  
  // Validate that pasteId is a valid UUID
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(pasteId)) {
    notFound();
  }
  
  const session = await getSession();
  const queryClient = getQueryClient();

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ErrorBoundary fallback={<div>There was an error loading this paste</div>}>
        <Suspense fallback={<div>Loading paste...</div>}>
          <PasteViewContents 
            userId={userId} 
            pasteId={pasteId} 
            currentUser={session?.user || null}
          />
        </Suspense>
      </ErrorBoundary>
    </HydrationBoundary>
  );
};

export default PasteViewPage;