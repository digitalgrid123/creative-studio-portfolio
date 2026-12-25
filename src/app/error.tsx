"use client";

import StatePage from "@/components/shared/StatePage";

export default function ErrorPage({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return <StatePage retry={retry} />;
}
