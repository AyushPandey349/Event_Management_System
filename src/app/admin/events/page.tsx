import { EventsTable } from "@/components/admin/EventsTable";
import { events } from "@/lib/data";

export default function ManageEventsPage() {
    return (
        <div>
            <h1 className="font-headline text-3xl font-semibold mb-6">Manage Events</h1>
            <EventsTable events={events} />
        </div>
    )
}
