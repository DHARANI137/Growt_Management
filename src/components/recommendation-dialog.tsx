
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Loader2, Sparkles, MapPin } from "lucide-react";

interface RecommendationDialogProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    isLoading: boolean;
    recommendation: { recommendedSlotId: string; reason: string; } | null;
    error: string | null;
}

export function RecommendationDialog({
    isOpen,
    onOpenChange,
    isLoading,
    recommendation,
    error
}: RecommendationDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline text-2xl">
            <Sparkles className="h-6 w-6 text-primary" />
            AI Parking Recommendation
          </DialogTitle>
          <DialogDescription>
            Finding the best available parking slot for you.
          </DialogDescription>
        </DialogHeader>
        <div className="py-6 text-center">
            {isLoading && (
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    <p className="text-muted-foreground">Analyzing distances and live occupancy...</p>
                </div>
            )}
            {error && !isLoading && (
                <p className="text-destructive">{error}</p>
            )}
            {recommendation && !isLoading && (
                <div className="space-y-4">
                    <div className="rounded-lg border-2 border-accent bg-accent/10 p-4">
                        <p className="text-sm text-muted-foreground">Our top pick for you is:</p>
                        <p className="text-2xl font-bold text-accent">{recommendation.recommendedSlotId}</p>
                    </div>
                     <div className="text-left">
                        <h4 className="font-semibold flex items-center gap-1"><MapPin className="h-4 w-4" /> Reason</h4>
                        <p className="text-sm text-muted-foreground">{recommendation.reason}</p>
                     </div>
                </div>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
