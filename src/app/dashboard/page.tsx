import { ErrorBoundary } from "react-error-boundary";
import { Suspense } from "react";

import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/trpc/server";
import { getSession, redirectToLogin } from "@/lib/auth";

import { DashboardContents } from "./_ui/dashboard-contents";

const DashboardPage = async () => {
  const session = await getSession();

  if (!session) redirectToLogin("/dashboard");
  
  const queryClient = getQueryClient();

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ErrorBoundary fallback={<div>There was an error loading your dashboard</div>}>
        <Suspense fallback={<div>Loading dashboard...</div>}>
          <DashboardContents />
        </Suspense>
      </ErrorBoundary>
    </HydrationBoundary>
  );
};

export default DashboardPage;