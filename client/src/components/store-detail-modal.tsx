import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, MapPin, Phone, Globe, MessageSquare, X } from "lucide-react";
import { Store, Rating } from "@shared/schema";

interface StoreDetailModalProps {
  store: Store;
  onClose: () => void;
  onRate: () => void;
}

interface RatingWithUser extends Rating {
  user: {
    id: string;
    username: string;
    initials: string;
  } | null;
}

export default function StoreDetailModal({ store, onClose, onRate }: StoreDetailModalProps) {
  const { user } = useAuth();

  const { data: ratings = [] } = useQuery<RatingWithUser[]>({
    queryKey: ["/api/stores", store.id, "ratings"],
  });

  const rating = parseFloat(store.averageRating || "0");
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold" data-testid="text-modal-store-name">
              {store.name}
            </DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-modal">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Store Image */}
          {store.imageUrl ? (
            <img
              src={store.imageUrl}
              alt={store.name}
              className="w-full h-64 object-cover rounded-lg"
            />
          ) : (
            <div className="w-full h-64 bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-10 h-10 text-white" />
                </div>
                <p className="text-primary-700 font-medium text-lg">{store.category}</p>
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <div className="flex text-secondary-500 text-xl">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < fullStars
                              ? "fill-current"
                              : i === fullStars && hasHalfStar
                              ? "fill-current opacity-50"
                              : ""
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-lg font-semibold text-gray-900" data-testid="text-modal-rating">
                      {store.averageRating}
                    </span>
                    <span className="text-gray-500">
                      ({store.totalRatings} reviews)
                    </span>
                  </div>
                </div>
                {user && (
                  <Button onClick={onRate} data-testid="button-write-review">
                    <Star className="w-4 h-4 mr-2" />
                    Write Review
                  </Button>
                )}
              </div>
              
              <Badge variant="outline" className="mb-4">
                {store.category}
              </Badge>
              
              <p className="text-gray-700 mb-6" data-testid="text-modal-description">
                {store.description}
              </p>
              
              {/* Reviews */}
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Reviews</h3>
              <div className="space-y-4">
                {ratings.slice(0, 5).map((review) => (
                  <div key={review.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-start space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-primary-100 text-primary-600">
                          {review.user?.initials || "??"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-gray-900">
                            {review.user?.username || "Anonymous"}
                          </span>
                          <div className="flex text-secondary-500 text-sm">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${i < review.rating ? "fill-current" : ""}`}
                              />
                            ))}
                          </div>
                          <span className="text-gray-500 text-sm">
                            {formatDate(review.createdAt)}
                          </span>
                        </div>
                        {review.review && (
                          <p className="text-gray-700 text-sm" data-testid={`text-review-${review.id}`}>
                            {review.review}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {ratings.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No reviews yet. Be the first to review this store!</p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Store Information</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                    <span className="text-gray-700" data-testid="text-modal-address">
                      {store.address}
                    </span>
                  </div>
                  
                  {store.phone && (
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{store.phone}</span>
                    </div>
                  )}
                  
                  {store.website && (
                    <div className="flex items-center space-x-2">
                      <Globe className="w-4 h-4 text-gray-400" />
                      <a
                        href={store.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:underline"
                      >
                        Visit Website
                      </a>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Quick Stats</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Reviews</span>
                    <span className="text-gray-900 font-medium">{store.totalRatings}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average Rating</span>
                    <span className="text-gray-900 font-medium">{store.averageRating}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Category</span>
                    <span className="text-gray-900 font-medium">{store.category}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
