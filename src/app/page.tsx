import { EventList } from "@/components/events/EventList";
import { EventSearch } from "@/components/events/EventSearch";
import { events } from "@/lib/data";
import { Suspense } from "react";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{
    query?: string;
    category?: string;
  }>;
}) {
  const params = await searchParams;
  const query = params?.query ?? "";
  const category = params?.category ?? "";

  const filteredEvents = events.filter((event) => {
    const matchesQuery =
      event.name.toLowerCase().includes(query.toLowerCase()) ||
      event.description.toLowerCase().includes(query.toLowerCase());

    const matchesCategory = category
      ? event.category.toLowerCase() === category.toLowerCase()
      : true;

    return matchesQuery && matchesCategory;
  });

  return (
    <main className="flex-1">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <section className="text-center py-12 md:py-16 bg-card rounded-xl shadow-lg">
          <div className="absolute top-0 left-0 w-full h-full bg-primary/10 rounded-xl z-0" />
          <div className="relative z-10">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary-foreground">
              Discover Your Next Event in India
            </h1>
            <p className="mt-4 text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto">
              Browse, book, and manage events with ease. Your ultimate guide to the best events across India.
            </p>
          </div>
        </section>

        <section className="my-10">
          <Suspense fallback={<div>Loading search...</div>}>
            <EventSearch />
          </Suspense>
        </section>

        <section>
          <h2 className="font-headline text-3xl font-semibold mb-6">
            Upcoming Events
          </h2>

          {filteredEvents.length > 0 ? (
            <EventList events={filteredEvents} />
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-16 border-2 border-dashed rounded-lg">
              <h3 className="text-xl font-semibold">No Events Found</h3>
              <p className="text-muted-foreground mt-2">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}