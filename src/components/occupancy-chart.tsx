
'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Car } from 'lucide-react';

interface OccupancyChartProps {
    totalVehicles: number;
    totalCapacity: number;
}

export function OccupancyChart({ totalVehicles, totalCapacity }: OccupancyChartProps) {
    const occupancyPercentage = totalCapacity > 0 ? (totalVehicles / totalCapacity) * 100 : 0;
    
    let barColor = 'bg-green-500';
    if (occupancyPercentage > 85) {
        barColor = 'bg-red-500';
    } else if (occupancyPercentage > 60) {
        barColor = 'bg-yellow-500';
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-headline">
                    <Car className="h-6 w-6 text-primary" />
                    Total Occupancy
                </CardTitle>
                 <CardDescription>
                    {totalVehicles.toLocaleString()} / {totalCapacity.toLocaleString()} Vehicles
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-8 w-full rounded-full bg-muted">
                    <div
                        className={`h-8 rounded-full transition-all duration-500 ${barColor}`}
                        style={{ width: `${occupancyPercentage}%` }}
                    />
                </div>
                 <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                </div>
            </CardContent>
        </Card>
    )
}
