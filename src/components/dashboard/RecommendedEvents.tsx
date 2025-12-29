"use client";

import { getEventRecommendations } from '@/ai/flows/event-recommendations';
import { bookings, events } from '@/lib/data';
import type { Event } from '@/lib/definitions';
import { useEffect, useState, useTransition } from 'react';
import { EventCard } from '@/components/events/EventCard';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card } from '../ui/card';

const Skeleton = () => (
    <div>
        <div className="flex justify-between items-center mb-6">
            <div className="h-9 bg-muted rounded-md w-1/3 animate-pulse"></div>
            <div className="h-10 bg-muted rounded-md w-24 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
                <Card key={i} className="p-4 rounded-lg shadow-sm animate-pulse">
                    <div className="aspect-video bg-muted rounded-md mb-4"></div>
                    <div className="h-5 bg-muted rounded-md w-3/4 mb-2"></div>
                    <div className="h-4 bg-muted rounded-md w-1/2 mb-4"></div>
                    <div className="flex justify-between items-center">
                        <div className="h-7 bg-muted rounded-md w-1/4"></div>
                        <div className="h-9 bg-muted rounded-md w-1/3"></div>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);


export function RecommendedEvents() {
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] = useState<Event[]>([]);
  const { toast } = useToast();

  const handleGetRecommendations = () => {
    startTransition(async () => {
      try {
        const userBookings = bookings.filter(b => b.userId === '1');
        const userBookingHistory = JSON.stringify(
          userBookings.map(b => events.find(e => e.id === b.eventId)).filter(Boolean)
        );

        if (JSON.parse(userBookingHistory).length === 0) {
            setRecommendations([]);
            return;
        }

        const result = await getEventRecommendations({ userBookingHistory });
        
        let recommendedEventObjects: {name: string}[] = [];
        try {
            recommendedEventObjects = JSON.parse(result.recommendedEvents);
        } catch (e) {
            console.error("Failed to parse AI recommendations:", e);
            toast({
                title: "Could not parse recommendations",
                description: "The AI returned an unexpected format. Please try again.",
                variant: 'destructive'
            });
            return;
        }
        
        const recommendedEventNames = recommendedEventObjects.map(e => e.name);

        const recommendedEvents = events.filter(e => 
            recommendedEventNames.includes(e.name) &&
            !userBookings.some(b => b.eventId === e.id)
        );

        setRecommendations(recommendedEvents);
        if (recommendedEvents.length === 0 && !isPending) {
            toast({
                title: "No new recommendations",
                description: "We couldn't find any new events for you right now. Check back later!",
            });
        }
      } catch (error) {
        console.error(error);
        toast({
            title: "Error fetching recommendations",
            description: "Something went wrong. Please try again later.",
            variant: 'destructive'
        });
      }
    });
  };
  
  useEffect(() => {
    handleGetRecommendations();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-headline text-3xl font-semibold">Recommended For You</h1>
        <Button onClick={handleGetRecommendations} disabled={isPending}>
          {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4"/>}
          Refresh
        </Button>
      </div>
      
      {isPending && recommendations.length === 0 ? (
        <Skeleton />
      ) : recommendations.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        !isPending && (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-semibold">No Recommendations Yet</h3>
            <p className="text-muted-foreground mt-2">Book some events to get personalized recommendations!</p>
          </div>
        )
      )}
    </div>
  );
}

RecommendedEvents.Skeleton = Skeleton;
