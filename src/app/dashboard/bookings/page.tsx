import { bookings, events } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Calendar, MapPin, Ticket } from 'lucide-react';

export default function BookingsPage() {
    // Mocking user with ID '1'
    const userBookings = bookings.filter(b => b.userId === '1');
    const bookedEvents = userBookings.map(booking => {
        const event = events.find(e => e.id === booking.eventId);
        return { ...booking, event };
    }).filter(item => item.event);

    return (
        <div>
            <h1 className="font-headline text-3xl font-semibold mb-6">My Bookings</h1>
            {bookedEvents.length > 0 ? (
                <div className="space-y-4">
                    {bookedEvents.map(({ id, tickets, event }) => (
                        <Card key={id} className="overflow-hidden">
                            <div className="flex flex-col sm:flex-row">
                                <div className="sm:w-1/3 md:w-1/4 relative">
                                    <Image 
                                        src={event!.imageUrl}
                                        alt={event!.name}
                                        width={400}
                                        height={225}
                                        className="object-cover w-full h-full aspect-video sm:aspect-auto"
                                        data-ai-hint={event!.imageHint}
                                    />
                                </div>
                                <div className="sm:w-2/3 md:w-3/4">
                                    <CardHeader>
                                        <CardTitle className="font-headline">{event!.name}</CardTitle>
                                        <CardDescription className="flex items-center gap-2 pt-1"><Ticket className="w-4 h-4"/> You booked {tickets} {tickets > 1 ? 'tickets' : 'ticket'}.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Calendar className="w-4 h-4" />
                                            <span>{format(new Date(event!.date), "MMMM d, yyyy 'at' h:mm a")}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <MapPin className="w-4 h-4" />
                                            <span>{event!.location}</span>
                                        </div>
                                    </CardContent>
                                    <div className="p-6 pt-0">
                                         <Button asChild variant="outline">
                                            <Link href={`/events/${event!.id}`}>View Event Details</Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <h3 className="text-xl font-semibold">You haven&apos;t booked any events yet.</h3>
                    <p className="text-muted-foreground mt-2">Start exploring events to find your next experience!</p>
                    <Button asChild className="mt-4">
                        <Link href="/">Browse Events</Link>
                    </Button>
                </div>
            )}
        </div>
    );
}
