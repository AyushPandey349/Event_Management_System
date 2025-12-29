import type { Event } from '@/lib/definitions';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Tag, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

type EventCardProps = {
  event: Event;
};

export function EventCard({ event }: EventCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-2xl">
      <Link href={`/events/${event.id}`} className="flex flex-col h-full">
        <CardHeader className="p-0 relative">
          <Image
            src={event.imageUrl}
            alt={event.name}
            width={600}
            height={400}
            className="aspect-video object-cover"
            data-ai-hint={event.imageHint}
          />
        </CardHeader>
        <CardContent className="flex-grow p-4 space-y-2">
            <Badge variant="secondary" className="mb-2">{event.category}</Badge>
            <CardTitle className="text-xl font-headline leading-tight">{event.name}</CardTitle>
          <div className="text-sm text-muted-foreground space-y-2">
             <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{format(new Date(event.date), "MMMM d, yyyy 'at' h:mm a")}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{event.location}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 flex justify-between items-center">
          <div className="text-lg font-bold text-primary">
            Rs {event.price.toLocaleString('en-IN')}
          </div>
          <Button variant="ghost" size="sm" asChild>
            <div>
              Details <ArrowRight className="ml-2 h-4 w-4" />
            </div>
          </Button>
        </CardFooter>
      </Link>
    </Card>
  );
}
