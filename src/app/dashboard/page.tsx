import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { events, bookings } from "@/lib/data";
import { format } from "date-fns";
import { ArrowUpRight } from "lucide-react";
import Link from 'next/link';
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
    const userBookings = bookings.filter(b => b.userId === '1'); // Mock user
    const upcomingEvent = events
        .filter(e => userBookings.some(b => b.eventId === e.id) && new Date(e.date) > new Date())
        .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Bookings
              </CardTitle>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="h-4 w-4 text-muted-foreground"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userBookings.length}</div>
              <p className="text-xs text-muted-foreground">
                events you've booked
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Tickets
              </CardTitle>
               <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="h-4 w-4 text-muted-foreground"
              >
                <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                <path d="M13 5v2" />
                <path d="M13 17v2" />
                <path d="M13 11v2" />
              </svg>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userBookings.reduce((acc, b) => acc + b.tickets, 0)}</div>
              <p className="text-xs text-muted-foreground">
                tickets purchased in total
              </p>
            </CardContent>
          </Card>
         
          <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Your Next Event</CardTitle>
                <CardDescription>
                    {upcomingEvent ? `You have an upcoming event: ${upcomingEvent.name}` : "You have no upcoming events."}
                </CardDescription>
            </CardHeader>
             <CardContent>
             {upcomingEvent ? (
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-semibold">{upcomingEvent.name}</p>
                        <p className="text-sm text-muted-foreground">{format(new Date(upcomingEvent.date), "MMMM d, yyyy 'at' h:mm a")}</p>
                    </div>
                     <Button asChild size="sm" className="ml-auto gap-1">
                        <Link href={`/events/${upcomingEvent.id}`}>
                            View Event
                            <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            ) : (
                <div className="text-center text-muted-foreground py-4">
                    <p>Why not browse for a new one?</p>
                     <Button asChild size="sm" className="mt-2">
                        <Link href="/">Browse Events</Link>
                    </Button>
                </div>
            )}
             </CardContent>
          </Card>
        </div>
    );
}
