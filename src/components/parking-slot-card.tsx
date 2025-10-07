
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Car } from "lucide-react";

interface ParkingSlot {
    slotId: string;
    name: string;
    capacity: number;
    rates: {
        'Autos & Bikes': number;
        'Cars & Tempos': number;
        'Buses & Trucks': number;
    };
}

interface ParkingSlotCardProps {
    slot: ParkingSlot;
    liveVehicles: number;
    predictedOccupancy: number | null;
    isRecommended: boolean;
}

export function ParkingSlotCard({ slot, liveVehicles, predictedOccupancy, isRecommended }: ParkingSlotCardProps) {
    const occupancyPercentage = (liveVehicles / slot.capacity) * 100;

    const getStatus = (): { color: string; label: string } => {
        if (occupancyPercentage > 85) return { color: 'bg-red-500', label: 'Full' };
        if (occupancyPercentage > 60) return { color: 'bg-yellow-500', label: 'Filling Up' };
        return { color: 'bg-green-500', label: 'Available' };
    };

    const status = getStatus();

    return (
        <Card className={isRecommended ? "border-accent border-2" : ""}>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="font-headline">{slot.name}</CardTitle>
                    {isRecommended && <Badge variant="outline" className="border-accent text-accent"><Sparkles className="mr-1 h-3 w-3" /> Recommended</Badge>}
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Live Occupancy</span>
                    <div className="flex items-center gap-2">
                        <span>{status.label}</span>
                        <div className={`h-2.5 w-2.5 rounded-full ${status.color}`}></div>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <div className="mb-1 flex justify-between">
                        <span className="text-lg font-bold">{liveVehicles} / {slot.capacity}</span>
                        <span className="text-lg font-bold">{occupancyPercentage.toFixed(0)}%</span>
                    </div>
                    <Progress value={occupancyPercentage} />
                    {predictedOccupancy !== null && (
                        <p className="mt-1 text-right text-xs text-muted-foreground">
                            AI Prediction: <span className="font-semibold">{predictedOccupancy.toFixed(0)}%</span> in 30 mins
                        </p>
                    )}
                </div>
                <div className="space-y-2 rounded-md border p-3">
                    <h4 className="text-sm font-semibold">Parking Rates</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                        {Object.entries(slot.rates).map(([vehicle, rate]) => (
                            <li key={vehicle} className="flex justify-between">
                                <span>{vehicle}</span>
                                <span className="font-mono">₹{rate}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}
