import { BookingsTable } from "@/components/admin/BookingsTable";
import { bookings, events, users } from "@/lib/data";

export default function ManageBookingsPage() {
    const populatedBookings = bookings.map(booking => {
        const user = users.find(u => u.id === booking.userId);
        const event = events.find(e => e.id === booking.eventId);
        return {
            ...booking,
            user,
            event,
        };
    });

    return (
        <div>
            <h1 className="font-headline text-3xl font-semibold mb-6">Manage Bookings</h1>
            <BookingsTable bookings={populatedBookings} />
        </div>
    )
}
