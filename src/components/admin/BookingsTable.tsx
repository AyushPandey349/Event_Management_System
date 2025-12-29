"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import type { Booking, User, Event } from "@/lib/definitions";
import { format } from "date-fns";
import { MoreHorizontal } from "lucide-react";
import { Button } from "../ui/button";

type PopulatedBooking = Booking & {
    user?: User;
    event?: Event;
}

export function BookingsTable({ bookings }: { bookings: PopulatedBooking[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Event</TableHead>
          <TableHead>User</TableHead>
          <TableHead>Tickets</TableHead>
          <TableHead>Booking Date</TableHead>
          <TableHead>Total Price</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {bookings.map((booking) => (
          <TableRow key={booking.id}>
            <TableCell className="font-medium">{booking.event?.name || 'N/A'}</TableCell>
            <TableCell>{booking.user?.name || 'N/A'}</TableCell>
            <TableCell>{booking.tickets}</TableCell>
            <TableCell>{format(new Date(booking.bookingDate), 'MMM d, yyyy')}</TableCell>
            <TableCell>₹{((booking.event?.price || 0) * booking.tickets).toLocaleString('en-IN')}</TableCell>
            <TableCell>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button aria-haspopup="true" size="icon" variant="ghost">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  <DropdownMenuItem>Cancel Booking</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
