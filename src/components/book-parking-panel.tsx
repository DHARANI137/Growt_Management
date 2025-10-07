'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Car, User, Phone, Ticket, ParkingCircle, QrCode } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { staticParkingSlots } from '@/lib/parking-data';
import Link from 'next/link';

const bookingFormSchema = z.object({
  fullName: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  phoneNumber: z.string().regex(/^\d{10}$/, { message: 'Please enter a valid 10-digit phone number.' }),
  vehicleType: z.enum(['Autos & Bikes', 'Cars & Tempos', 'Buses & Trucks']),
  vehicleNumber: z.string().min(6, { message: 'Vehicle number must be at least 6 characters.' }),
  visitDate: z.date({
    required_error: 'A date of visit is required.',
  }),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

export default function BookParkingPanel() {
  const { toast } = useToast();
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({ id: '', slot: '' });

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      vehicleNumber: '',
    },
  });

  function onSubmit(data: BookingFormValues) {
    // Simulate booking
    const assignedSlot = staticParkingSlots[Math.floor(Math.random() * staticParkingSlots.length)];
    const bookingId = `BK-${Date.now().toString().slice(-6)}`;
    
    setBookingDetails({ id: bookingId, slot: assignedSlot.name });
    setBookingSuccess(true);
    
    toast({
      title: 'Booking Successful!',
      description: `Parking confirmed at ${assignedSlot.name}. Booking ID: ${bookingId}`,
    });
  }
  
  if (bookingSuccess) {
    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader className="text-center">
                <Ticket className="mx-auto h-12 w-12 text-green-500" />
                <CardTitle className="text-2xl">Booking Confirmed</CardTitle>
                <CardDescription>Your parking slot has been reserved.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-center">
                <div className="p-4 bg-sandalwood-cream border-2 border-lotus-pink/40 rounded-lg shadow-md self-center inline-block devotional-card">
                     <QrCode className="h-40 w-40 text-black" />
                </div>
                <div className="rounded-lg border bg-muted p-4">
                    <p className="text-sm text-muted-foreground">Booking ID</p>
                    <p className="font-mono text-lg font-semibold">{bookingDetails.id}</p>
                    <p className="mt-2 text-sm text-muted-foreground">Assigned Parking Lot</p>
                    <p className="text-lg font-semibold">{bookingDetails.slot}</p>
                </div>
                <p className="text-xs text-muted-foreground">Please show this confirmation at the parking entrance.</p>
                <Button variant="outline" className="w-full" onClick={() => setBookingSuccess(false)}>Book Another Slot</Button>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-headline">
            <ParkingCircle className="h-6 w-6 text-primary" />
            Book Your Parking Slot
        </CardTitle>
        <CardDescription>Fill out the form to reserve your spot at Somnath Temple.</CardDescription>
        </CardHeader>
        <CardContent>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input placeholder="e.g. Ramesh Kumar" className="pl-9" {...field} />
                        </div>
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input type="tel" placeholder="10-digit mobile number" className="pl-9" {...field} />
                        </div>
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <FormField
                control={form.control}
                name="vehicleType"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Vehicle Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select vehicle category" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="Autos & Bikes">Autos & Bikes (₹30)</SelectItem>
                        <SelectItem value="Cars & Tempos">Cars & Tempos (₹50)</SelectItem>
                        <SelectItem value="Buses & Trucks">Buses & Trucks (₹100)</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="vehicleNumber"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Vehicle Number</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g. GJ11AB1234" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            <FormField
                control={form.control}
                name="visitDate"
                render={({ field }) => (
                <FormItem className="flex flex-col">
                    <FormLabel>Date of Visit</FormLabel>
                    <Popover>
                    <PopoverTrigger asChild>
                        <FormControl>
                        <Button
                            variant={'outline'}
                            className={cn(
                            'w-full pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground'
                            )}
                        >
                            {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                        </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                        initialFocus
                        />
                    </PopoverContent>
                    </Popover>
                    <FormMessage />
                </FormItem>
                )}
            />
            <Button type="submit" className="w-full" size="lg">Confirm Booking</Button>
            </form>
        </Form>
        </CardContent>
    </Card>
  );
}
