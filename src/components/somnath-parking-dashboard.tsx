
'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2 } from 'lucide-react';

import { staticParkingSlots, type ParkingSlot } from '@/lib/parking-data';
import { ParkingSlotCard } from './parking-slot-card';
import { CrowdDensityCard } from './crowd-density-card';
import { OccupancyChart } from './occupancy-chart';
import { RecommendationDialog } from './recommendation-dialog';
import { predictOccupancy } from '@/ai/flows/occupancy-prediction';
import { intelligentSlotRecommendation } from '@/ai/flows/intelligent-slot-recommendation';
import type { OccupancyPredictionInput, OccupancyPredictionOutput, IntelligentSlotRecommendationInput, IntelligentSlotRecommendationOutput } from '@/ai/schemas';
import { Card, CardHeader, CardTitle, CardDescription } from './ui/card';
import BookParkingPanel from './book-parking-panel';

type LiveParkingData = Record<string, { liveVehicles: number; predictedOccupancy: number | null }>;

function getDayOfWeek() {
    return new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
}

function getTimeOfDay() {
    return new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date());
}


export default function SomnathParkingDashboard() {
    const [liveData, setLiveData] = useState<LiveParkingData>({});
    const [isRecommendationLoading, setIsRecommendationLoading] = useState(false);
    const [recommendation, setRecommendation] = useState<IntelligentSlotRecommendationOutput | null>(null);
    const [recommendationError, setRecommendationError] = useState<string | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    // Initialize live data and predictions
    useEffect(() => {
        const initialData: LiveParkingData = {};
        staticParkingSlots.forEach(slot => {
            initialData[slot.slotId] = {
                liveVehicles: Math.floor(Math.random() * slot.capacity * 0.7),
                predictedOccupancy: null
            };
        });
        setLiveData(initialData);

        // Fetch initial predictions
        fetchPredictions(initialData);

    }, []);

    // Simulate live vehicle count changes
    useEffect(() => {
        const interval = setInterval(() => {
            setLiveData(prevData => {
                const newData = { ...prevData };
                for (const slotId in newData) {
                    const slot = staticParkingSlots.find(s => s.slotId === slotId);
                    if (slot) {
                        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
                        const current = newData[slotId].liveVehicles;
                        newData[slotId].liveVehicles = Math.max(0, Math.min(slot.capacity, current + change));
                    }
                }
                return newData;
            });
        }, 5000); // Update every 5 seconds
        return () => clearInterval(interval);
    }, []);
    
    // Periodically fetch new AI predictions
    useEffect(() => {
        const predictionInterval = setInterval(() => {
            fetchPredictions(liveData);
        }, 60000); // Fetch new predictions every minute
        return () => clearInterval(predictionInterval);
    }, [liveData]);


    const fetchPredictions = async (currentData: LiveParkingData) => {
        const timeOfDay = getTimeOfDay();
        const dayOfWeek = getDayOfWeek();

        const predictionPromises = staticParkingSlots.map(slot => {
            const input: OccupancyPredictionInput = {
                slotId: slot.slotId,
                timeOfDay,
                dayOfWeek,
                weather: 'Clear', // Dummy weather
            };
            return predictOccupancy(input);
        });

        try {
            const results = await Promise.all(predictionPromises);
            setLiveData(prevData => {
                const newData = { ...prevData };
                results.forEach((result, index) => {
                    const slotId = staticParkingSlots[index].slotId;
                    newData[slotId].predictedOccupancy = result.predictedOccupancy;
                });
                return newData;
            });
        } catch (error) {
            console.error("Error fetching occupancy predictions:", error);
        }
    };
    
    const handleFindParking = async () => {
        setIsDialogOpen(true);
        setIsRecommendationLoading(true);
        setRecommendation(null);
        setRecommendationError(null);

        // Simulate getting user's location
        const userLocation = { latitude: 20.889, longitude: 70.403 };

        const input: IntelligentSlotRecommendationInput = {
            currentLocation: userLocation,
            parkingSlots: staticParkingSlots.map(slot => ({
                slotId: slot.slotId,
                location: { latitude: slot.latitude, longitude: slot.longitude },
                predictedAvailability: 100 - (liveData[slot.slotId]?.predictedOccupancy ?? 50)
            }))
        };
        
        try {
            const result = await intelligentSlotRecommendation(input);
            setRecommendation(result);
        } catch (error) {
             console.error("Error fetching recommendation:", error);
             setRecommendationError("Sorry, the AI recommender is currently unavailable.");
        } finally {
            setIsRecommendationLoading(false);
        }
    }

    const totalVehicles = Object.values(liveData).reduce((sum, data) => sum + data.liveVehicles, 0);
    const totalCapacity = staticParkingSlots.reduce((sum, slot) => sum + slot.capacity, 0);


    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl font-headline">Smart Parking Dashboard</CardTitle>
                    <CardDescription>Live parking availability, AI recommendations, and booking.</CardDescription>
                </CardHeader>
            </Card>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-6">
                             <Button onClick={handleFindParking} size="lg" className="w-full">
                                <Sparkles className="mr-2 h-5 w-5" />
                                Find Best Parking
                            </Button>
                            {staticParkingSlots.slice(0,2).map(slot => (
                                <ParkingSlotCard 
                                    key={slot.slotId}
                                    slot={slot}
                                    liveVehicles={liveData[slot.slotId]?.liveVehicles ?? 0}
                                    predictedOccupancy={liveData[slot.slotId]?.predictedOccupancy ?? null}
                                    isRecommended={recommendation?.recommendedSlotId === slot.slotId}
                                />
                            ))}
                        </div>
                         <div className="space-y-6">
                            {staticParkingSlots.slice(2,4).map(slot => (
                                <ParkingSlotCard 
                                    key={slot.slotId}
                                    slot={slot}
                                    liveVehicles={liveData[slot.slotId]?.liveVehicles ?? 0}
                                    predictedOccupancy={liveData[slot.slotId]?.predictedOccupancy ?? null}
                                    isRecommended={recommendation?.recommendedSlotId === slot.slotId}
                                />
                            ))}
                        </div>
                    </div>
                </div>
                <aside className="space-y-6">
                    <BookParkingPanel />
                    <OccupancyChart totalVehicles={totalVehicles} totalCapacity={totalCapacity} />
                </aside>
            </div>
            
            <RecommendationDialog 
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                isLoading={isRecommendationLoading}
                recommendation={recommendation}
                error={recommendationError}
            />
        </div>
    );
}
