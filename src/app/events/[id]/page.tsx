import { events } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Tag, Users, Ticket } from 'lucide-react';
import { format } from 'date-fns';
import { Card, CardContent } from '@/components/ui/card';

export default function EventDetailPage({ params }: { params: { id: string } }) {
  const event = events.find((e) => e.id === params.id);

  if (!event) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
        <div className="md:col-span-3">
          <div className="relative aspect-video overflow-hidden rounded-xl shadow-lg mb-6">
            <Image
              src={event.imageUrl}
              alt={event.name}
              fill
              className="object-cover"
              data-ai-hint={event.imageHint}
            />
          </div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary-foreground">{event.name}</h1>
          <p className="text-lg text-muted-foreground">{event.description}</p>
        </div>

        <div className="md:col-span-2">
          <Card className="sticky top-24 shadow-xl">
            <CardContent className="p-6">
                <Button size="lg" className="w-full text-lg mb-6">
                    <Ticket className="mr-2 h-5 w-5" />
                    Book Ticket
                </Button>
              <div className="space-y-4 text-foreground/90">
                <h2 className="font-headline text-2xl font-semibold border-b pb-2">Event Details</h2>
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 mt-1 text-primary" />
                  <div>
                    <p className="font-semibold">Date & Time</p>
                    <p className="text-muted-foreground">{format(new Date(event.date), "EEEE, MMMM d, yyyy 'at' h:mm a")}</p>
                  </div>
                </div>
                 <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 mt-1 text-primary" />
                   <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-muted-foreground">{event.location}</p>
                  </div>
                </div>
                 <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 mt-1 text-primary" />
                  <div>
                    <p className="font-semibold">Organizer</p>
                    <p className="text-muted-foreground">{event.organizer}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Tag className="h-5 w-5 mt-1 text-primary" />
                   <div>
                    <p className="font-semibold">Category</p>
                    <Badge variant="secondary">{event.category}</Badge>
                  </div>
                </div>
                 <div className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 mt-1 text-primary"><path d="M8 8L16 16"/><path d="M8 16L16 8"/><path d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20z"/><path d="M8 12h8"/><path d="M12 16c-2.209 0-4-1.791-4-4s1.791-4 4-4"/></svg>
                   <div>
                    <p className="font-semibold">Price</p>
                    <p className="text-muted-foreground">₹{event.price.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
