import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star, X } from "lucide-react";
import { Store } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface RatingModalProps {
  store: Store;
  onClose: () => void;
}

export default function RatingModal({ store, onClose }: RatingModalProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [hoveredRating, setHoveredRating] = useState(0);

  const submitRatingMutation = useMutation({
    mutationFn: async (data: { rating: number; review?: string }) => {
      const res = await apiRequest("POST", `/api/stores/${store.id}/ratings`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stores", store.id, "ratings"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stores"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stores/featured"] });
      onClose();
      toast({
        title: "Review submitted",
        description: "Thank you for your review!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    if (rating === 0) {
      toast({
        title: "Rating required",
        description: "Please select a rating before submitting.",
        variant: "destructive",
      });
      return;
    }

    submitRatingMutation.mutate({
      rating,
      review: review.trim() || undefined,
    });
  };

  const getRatingText = (rating: number) => {
    const texts = ["Click to rate", "Poor", "Fair", "Good", "Very Good", "Excellent"];
    return texts[rating] || texts[0];
  };

  if (!user) {
    return null;
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold">Rate Your Experience</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-rating-modal">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-gray-600" data-testid="text-rating-store-name">{store.name}</p>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Star Rating */}
          <div className="text-center">
            <div 
              className="flex justify-center space-x-1 text-4xl mb-4"
              onMouseLeave={() => setHoveredRating(0)}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`cursor-pointer transition-colors ${
                    star <= (hoveredRating || rating)
                      ? "text-secondary-500 fill-current"
                      : "text-gray-300"
                  }`}
                  onMouseEnter={() => setHoveredRating(star)}
                  onClick={() => setRating(star)}
                  data-testid={`star-${star}`}
                />
              ))}
            </div>
            <p className="text-gray-600" data-testid="text-rating-description">
              {getRatingText(hoveredRating || rating)}
            </p>
          </div>
          
          {/* Review Text */}
          <div className="space-y-2">
            <Label htmlFor="review">Write a review (optional)</Label>
            <Textarea
              id="review"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Share your experience with others..."
              rows={4}
              className="resize-none"
              data-testid="textarea-review"
            />
          </div>
          
          {/* Actions */}
          <div className="flex space-x-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onClose}
              data-testid="button-cancel-rating"
            >
              Cancel
            </Button>
            <Button
              className="flex-1"
              onClick={handleSubmit}
              disabled={submitRatingMutation.isPending}
              data-testid="button-submit-rating"
            >
              {submitRatingMutation.isPending ? "Submitting..." : "Submit Rating"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
