import { RecommendedEvents } from "@/components/dashboard/RecommendedEvents";
import { Suspense } from "react";

export default function RecommendationsPage() {
    return (
        <div>
            <Suspense fallback={<RecommendedEvents.Skeleton />}>
                <RecommendedEvents />
            </Suspense>
        </div>
    )
}
