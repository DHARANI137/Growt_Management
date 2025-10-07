
'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Search, Upload, Mail, MapPin, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';
import { reportLostItemOrPerson } from '@/ai/flows/lost-and-found-flow';
import { LostAndFoundInputSchema, type LostAndFoundInput, type LostAndFoundOutput } from '@/ai/schemas';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export default function LostAndFoundPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LostAndFoundOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<LostAndFoundInput>({
    resolver: zodResolver(LostAndFoundInputSchema),
    defaultValues: {
      reportType: 'Lost Item',
      description: '',
      lastSeenLocation: '',
      contactInfo: '',
      photoDataUri: '',
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue('photoDataUri', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit: SubmitHandler<LostAndFoundInput> = async (data) => {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await reportLostItemOrPerson(data);
      setResult(response);
      toast({
        title: 'Report Submitted',
        description: `Your report ID is ${response.reportId}.`,
      });
    } catch (e: any) {
      setError('An error occurred while submitting your report. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="mx-auto max-w-4xl grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl font-headline">
              <Search className="h-6 w-6 text-primary" />
              Lost & Found Report
            </CardTitle>
            <CardDescription>
              Report a lost item or person. Our team and AI assistant will help you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="reportType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Report Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a report type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Lost Item">Lost Item</SelectItem>
                          <SelectItem value="Lost Person">Lost Person</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Describe the item or person, including details like color, brand, clothing, etc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastSeenLocation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Seen Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Near the main sanctum" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contactInfo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Contact Number</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="So we can reach you" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormItem>
                  <FormLabel>Photo (Optional)</FormLabel>
                  <FormControl>
                    <Input type="file" accept="image/*" onChange={handleFileChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    'Submit Report'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle>Report Status</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center h-64">
              {isLoading && <Loader2 className="h-12 w-12 animate-spin text-primary" />}
              {error && !isLoading && (
                <div className="text-destructive flex flex-col items-center gap-2">
                  <AlertCircle className="h-10 w-10" />
                  <p>{error}</p>
                </div>
              )}
              {result && !isLoading && (
                <div className="space-y-3">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
                  <h3 className="text-lg font-semibold">Report Filed Successfully</h3>
                  <p className="text-sm text-muted-foreground">Report ID: <span className="font-mono">{result.reportId}</span></p>
                  <p className="text-sm text-muted-foreground">Status: <span className="font-semibold">{result.status}</span></p>
                  <p className="p-3 bg-background rounded-md border text-sm">{result.message}</p>
                </div>
              )}
              {!isLoading && !result && !error && (
                <p className="text-muted-foreground">Your report status will appear here after submission.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
