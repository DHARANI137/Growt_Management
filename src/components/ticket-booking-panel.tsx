
'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Ticket as TicketIcon, QrCode, Users, IndianRupee, Minus, Plus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Progress } from './ui/progress';

// Mock data to simulate what would come from Firestore events collection
const initialEventsData = [
    // Featured 2025 Temple Events for booking
    { id: 'evt_2025_01', name: 'Yog Divas', price: 0, total_capacity: 3000, sold: 750 },
    { id: 'evt_2025_02', name: 'Ganga Dussehra', price: 100, total_capacity: 2500, sold: 500 },
    { id: 'evt_2025_03', name: 'Somnath Sthapnadin', price: 200, total_capacity: 4000, sold: 1200 },
    { id: 'evt_2025_05', name: 'Ram Janmotsav', price: 250, total_capacity: 5000, sold: 2000 },
    { id: 'evt_2025_08', name: 'Shivaratri', price: 300, total_capacity: 6000, sold: 3500 },
    
    // Featured 2024 Temple Events for booking
    { id: 'evt_2024_07', name: 'Festivals (Navratri/Diwali/etc.)', price: 100, total_capacity: 4000, sold: 3200 },
    { id: 'evt_2024_14', name: 'Marriage Ceremonies', price: 1000, total_capacity: 50, sold: 25 },
    
    // Featured 2022 Temple Events for booking
    { id: 'evt_2022_02', name: 'Spiritual Retreats', price: 500, total_capacity: 100, sold: 75 },
];

type EventData = typeof initialEventsData[0];

const bookingFormSchema = z.object({
  ticketType: z.string().min(1, 'Please select a ticket type'),
  quantity: z.number().min(1, 'At least one ticket is required').max(10, 'Cannot book more than 10 tickets'),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

export default function TicketBookingPanel() {
  const [events, setEvents] = useState(initialEventsData);
  const [bookedTicket, setBookedTicket] = useState<{ event: EventData; quantity: number, bookingId: string } | null>(null);
  const { toast } = useToast();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      quantity: 1,
    },
  });

  const onSubmit: SubmitHandler<BookingFormValues> = (data) => {
    const selectedEvent = events.find(e => e.id === data.ticketType);
    if (!selectedEvent) {
      toast({ variant: 'destructive', title: 'Error', description: 'Selected ticket type not found.' });
      return;
    }
    
    if (selectedEvent.total_capacity - selectedEvent.sold < data.quantity) {
        toast({ variant: 'destructive', title: 'Not enough tickets', description: 'The selected quantity is not available.' });
        return;
    }

    // Simulate booking
    setEvents(prevEvents => prevEvents.map(e => 
      e.id === data.ticketType ? { ...e, sold: e.sold + data.quantity } : e
    ));

    const bookingId = `TKT-${Date.now().toString().slice(-8)}`;
    setBookedTicket({ event: selectedEvent, quantity: data.quantity, bookingId });
    
    toast({
      title: 'Booking Successful!',
      description: `${data.quantity} x ${selectedEvent.name} ticket(s) booked.`,
    });
  };

  const handleNewBooking = () => {
    setBookedTicket(null);
    form.reset({ quantity: 1 });
  }

  if (bookedTicket) {
    const { event, quantity, bookingId } = bookedTicket;
    return (
        <Card className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 border-2 border-amber-400/60 shadow-2xl">
            <CardHeader className="bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 text-white rounded-t-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-800/30 via-red-800/30 to-yellow-800/30" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.15)_0%,transparent_60%)]" />
                
                <CardTitle className="relative flex items-center gap-3 text-2xl font-heading font-black">
                    <div className="p-2 bg-white/20 rounded-full border-2 border-white/30 backdrop-blur-sm">
                        <TicketIcon className="h-8 w-8" />
                    </div>
                    🎫 Darshan Booking Confirmed
                </CardTitle>
                <CardDescription className="relative text-yellow-100/95 text-lg font-bold">
                    Your sacred darshan is confirmed. Total contribution: ₹{event.price * quantity}
                </CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
                <div className="flex flex-col items-center gap-6">
                    <div className="p-8 bg-gradient-to-br from-white via-amber-50 to-orange-50 rounded-2xl shadow-xl border-2 border-amber-400/60 hover:shadow-2xl transition-all duration-300">
                        <QrCode className="h-48 w-48 text-orange-700" />
                        <p className="text-center text-orange-800 font-black mt-4 text-lg">🕉️ Sacred QR Code 🕉️</p>
                    </div>
                    
                    <div className="w-full bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 rounded-xl border-2 border-amber-400/60 p-6 space-y-3 shadow-lg">
                        <div className="flex items-center gap-2 text-xl font-black text-orange-900 mb-4">
                            <span className="text-2xl">🏛️</span>
                            <span>Darshan Details</span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-orange-900">
                            <div className="flex items-center gap-2">
                                <span className="font-black">📋 Booking ID:</span>
                                <span className="font-mono bg-white px-3 py-1 rounded border-2 border-amber-400/60 text-orange-800 font-bold">{bookingId}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="font-black">🎭 Event:</span>
                                <span className="font-black text-red-800">{event.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="font-black">👥 Quantity:</span>
                                <span className="font-black text-red-800">{quantity} devotee(s)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="font-black">💰 Total Paid:</span>
                                <span className="font-black text-green-800 text-lg">₹{event.price * quantity}</span>
                            </div>
                        </div>
                    </div>
                    
                    <Button 
                        onClick={handleNewBooking} 
                        className="w-full bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 hover:from-orange-800 hover:via-red-800 hover:to-yellow-800 text-white font-black py-3 px-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-amber-400/60 transform hover:scale-105"
                        size="lg"
                    >
                        <TicketIcon className="h-5 w-5 mr-2" />
                        Book Another Darshan
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 border-2 border-amber-400/60 shadow-2xl">
      <CardHeader className="bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 text-white rounded-t-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-800/30 via-red-800/30 to-yellow-800/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.15)_0%,transparent_60%)]" />
        
        <CardTitle className="relative flex items-center gap-3 text-2xl font-heading font-black">
          <div className="p-2 bg-white/20 rounded-full border-2 border-white/30 backdrop-blur-sm">
            <TicketIcon className="h-8 w-8" />
          </div>
          🏛️ Sacred Darshan Booking
        </CardTitle>
        <CardDescription className="relative text-yellow-100/95 text-lg font-bold">
          Select your preferred sacred darshan and view real-time availability.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-8 space-y-8">
        {/* Event Cards Grid */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xl font-black text-orange-900 mb-6">
            <span className="text-2xl">🎭</span>
            <span>Available Sacred Events</span>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {events.map(event => {
                const remaining = event.total_capacity - event.sold;
                const soldPercentage = (event.sold / event.total_capacity) * 100;
                return (
                    <Card key={event.id} className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 border-2 border-amber-400/60 hover:border-orange-500/80 transition-all duration-300 hover:shadow-xl shadow-lg">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg font-heading text-orange-900 flex items-center gap-2 font-black">
                                <span className="text-xl">🪔</span>
                                {event.name}
                            </CardTitle>
                            <CardDescription className="flex items-center font-black text-green-800 text-base">
                                <IndianRupee className="h-5 w-5 mr-1"/>
                                {event.price === 0 ? 'Free Entry' : `${event.price} per devotee`}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm font-black text-orange-900">
                                    <span>🎫 Availability</span>
                                    <span>{remaining > 0 ? `${remaining} slots left` : 'Fully Booked'}</span>
                                </div>
                                <Progress 
                                    value={soldPercentage} 
                                    className="h-3 bg-white/80 border border-amber-400/60"
                                />
                                <div className="flex justify-between text-xs text-orange-800 font-bold">
                                    <span>Booked: {event.sold.toLocaleString()}</span>
                                    <span>Capacity: {event.total_capacity.toLocaleString()}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )
            })}
          </div>
        </div>

        {/* Booking Form */}
        <div className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 rounded-xl border-2 border-amber-400/60 p-6 shadow-lg">
          <div className="flex items-center gap-2 text-xl font-black text-orange-900 mb-6">
            <span className="text-2xl">📋</span>
            <span>Book Your Sacred Darshan</span>
          </div>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <FormField
                      control={form.control}
                      name="ticketType"
                      render={({ field }) => (
                          <FormItem>
                              <FormLabel className="text-orange-900 font-black text-base flex items-center gap-2">
                                <span className="text-lg">🎭</span>
                                Select Sacred Event
                              </FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                  <SelectTrigger className="h-12 bg-white border-2 border-amber-400/60 hover:border-orange-500/80 focus:border-orange-600 text-orange-900 font-bold shadow-lg">
                                      <SelectValue placeholder="Choose your darshan event..." />
                                  </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="bg-white border-amber-400/60">
                                      {events.map(e => (
                                        <SelectItem 
                                          key={e.id} 
                                          value={e.id}
                                          className="hover:bg-gradient-to-r hover:from-amber-100 hover:to-orange-100 text-orange-900"
                                        >
                                          <div className="flex items-center gap-2">
                                            <span>🪔</span>
                                            <span>{e.name}</span>
                                            <span className="text-green-800 font-black">
                                              (₹{e.price === 0 ? 'Free' : e.price})
                                            </span>
                                          </div>
                                        </SelectItem>
                                      ))}
                                  </SelectContent>
                              </Select>
                              <FormMessage />
                          </FormItem>
                      )}
                  />
                   <FormField
                      control={form.control}
                      name="quantity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-orange-900 font-black text-base flex items-center gap-2">
                            <span className="text-lg">👥</span>
                            Number of Devotees
                          </FormLabel>
                          <div className="flex items-center gap-3">
                             <Button 
                               type="button" 
                               size="icon" 
                               variant="outline" 
                               className="h-12 w-12 border-2 border-amber-400/60 hover:border-orange-500/80 hover:bg-gradient-to-br hover:from-amber-100 hover:to-orange-100 text-orange-900 shadow-lg transform hover:scale-105 transition-all duration-300" 
                               onClick={() => form.setValue('quantity', Math.max(1, field.value - 1))}
                             >
                               <Minus className="h-5 w-5"/>
                             </Button>
                             <FormControl>
                               <input 
                                 {...field} 
                                 type="number" 
                                 className="w-full text-center h-12 rounded-lg border-2 border-amber-400/60 bg-white text-xl font-black text-orange-900 focus:border-orange-600 focus:outline-none shadow-lg" 
                                 readOnly
                               />
                             </FormControl>
                             <Button 
                               type="button" 
                               size="icon" 
                               variant="outline" 
                               className="h-12 w-12 border-2 border-amber-400/60 hover:border-orange-500/80 hover:bg-gradient-to-br hover:from-amber-100 hover:to-orange-100 text-orange-900 shadow-lg transform hover:scale-105 transition-all duration-300" 
                               onClick={() => form.setValue('quantity', Math.min(10, field.value + 1))}
                             >
                               <Plus className="h-5 w-5"/>
                             </Button>
                          </div>
                           <FormMessage />
                        </FormItem>
                      )}
                    />
               </div>
               
              <Button 
                type="submit" 
                className="w-full h-14 bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 hover:from-orange-800 hover:via-red-800 hover:to-yellow-800 text-white font-black text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-amber-400/60 transform hover:scale-105"
                size="lg"
              >
                <div className="flex items-center gap-3">
                  <TicketIcon className="h-6 w-6" />
                  <span>🕉️ Confirm Sacred Darshan Booking 🕉️</span>
                </div>
              </Button>
            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  );
}
