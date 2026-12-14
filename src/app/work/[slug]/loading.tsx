import { PageSkeleton } from "@/components/ui/skeleton";

/** Shown while the route streams in. */
export default function Loading() {
  return <PageSkeleton cards={3} />;
}
