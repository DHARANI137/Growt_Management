'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, Siren, Zap, Loader2, ChevronsRight } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import type { GenerateAlertInput, GenerateAlertOutput } from '@/ai/flows/automated-alerting';
import { handleGenerateAlert } from '@/app/actions';

const formSchema = z.object({
  sensorData: z.string().min(10, 'Sensor data is too short.'),
  historicalAlerts: z.string().optional(),
});

const mockSensorData = `Timestamp: 2024-05-21T14:10:00Z, Area: Main Sanctum, Sensor: CO2, Value: 950ppm
Timestamp: 2024-05-21T14:10:00Z, Area: Main Sanctum, Sensor: CrowdDensity, Value: 0.95
Timestamp: 2024-05-21T14:10:00Z, Area: Main Sanctum, Sensor: Temp, Value: 32C
Timestamp: 2024-05-21T14:15:00Z, Area: Main Sanctum, Sensor: CO2, Value: 1100ppm
Timestamp: 2024-05-21T14:15:00Z, Area: Main Sanctum, Sensor: CrowdDensity, Value: 0.98
Timestamp: 2024-05-21T14:15:00Z, Area: Main Sanctum, Sensor: Temp, Value: 33C
Timestamp: 2024-05-21T14:20:00Z, Area: Main Sanctum, Sensor: CO2, Value: 1250ppm`;

const mockHistoricalAlerts = `2024-05-15: High CO2 levels detected in Main Sanctum, severity medium.
2024-05-18: Overcrowding near Gate 2, severity low.`;

export default function AutomatedAlertingPanel() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateAlertOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sensorData: mockSensorData,
      historicalAlerts: mockHistoricalAlerts,
    },
  });

  const onSubmit: SubmitHandler<GenerateAlertInput> = async (data) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await handleGenerateAlert(data);
      setResult(response);
    } catch (e) {
      setError('Failed to generate alert. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };
  
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'secondary';
      default:
        return 'default';
    }
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline">
          <Bot className="h-6 w-6 text-primary" />
          Automated Alerting
        </CardTitle>
        <CardDescription>AI-powered analysis of sensor data to generate proactive safety alerts.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="sensorData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Live Sensor Data</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Paste live sensor data here..." className="font-code text-xs" rows={8} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="historicalAlerts"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Historical Context (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Provide historical alerts for better context..." className="font-code text-xs" rows={4} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Zap className="mr-2 h-4 w-4" />
              )}
              Generate Alert
            </Button>
          </form>
        </Form>

        {result && (
           <Card className="mt-6 bg-muted/30">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-lg">
                <div className="flex items-center gap-2">
                  <Siren className="h-5 w-5 text-destructive"/>
                  {result.alertTitle}
                </div>
                <Badge variant={getSeverityBadge(result.severity)} className="capitalize">{result.severity}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm">{result.alertMessage}</p>
              <div className="flex items-start gap-3 rounded-lg border border-accent/50 bg-accent/10 p-3">
                <ChevronsRight className="h-5 w-5 flex-shrink-0 text-accent" />
                <div>
                  <h4 className="font-semibold text-sm">Suggested Action</h4>
                  <p className="text-sm text-muted-foreground">{result.suggestedAction}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}
