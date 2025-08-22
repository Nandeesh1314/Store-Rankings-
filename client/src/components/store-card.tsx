import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, MessageSquare } from "lucide-react";
import { Store } from "@shared/schema";

interface StoreCardProps {
  store: Store;
  onClick: () => void;
}

export default function StoreCard({ store, onClick }: StoreCardProps) {
  const rating = parseFloat(store.averageRating || "0");
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className="bg-surface rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer group">
      {store.imageUrl ? (
        <img
          src={store.imageUrl}
          alt={store.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star className="w-8 h-8 text-white" />
            </div>
            <p className="text-primary-700 font-medium">{store.category}</p>
          </div>
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors" data-testid={`text-store-name-${store.id}`}>
            {store.name}
          </h3>
          <div className="flex items-center space-x-1">
            <div className="flex text-secondary-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < fullStars
                      ? "fill-current"
                      : i === fullStars && hasHalfStar
                      ? "fill-current opacity-50"
                      : ""
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-gray-700" data-testid={`text-store-rating-${store.id}`}>
              {store.averageRating}
            </span>
          </div>
        </div>
        
        <Badge variant="outline" className="mb-3">
          {store.category}
        </Badge>
        
        <p className="text-gray-700 text-sm mb-4 line-clamp-3" data-testid={`text-store-description-${store.id}`}>
          {store.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="truncate">{store.address}</span>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <MessageSquare className="w-4 h-4 mr-1" />
            <span data-testid={`text-store-reviews-${store.id}`}>
              {store.totalRatings} reviews
            </span>
          </div>
        </div>
        
        <Button
          onClick={onClick}
          className="w-full"
          data-testid={`button-view-store-${store.id}`}
        >
          View Store Details
        </Button>
      </div>
    </div>
  );
}
