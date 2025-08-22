import { useQuery } from "@tanstack/react-query";
import { Store } from "@shared/schema";

export default function StatsSection() {
  const { data: stores = [] } = useQuery<Store[]>({
    queryKey: ["/api/stores"],
  });

  const stats = {
    totalStores: stores.length,
    totalReviews: stores.reduce((acc, store) => acc + (store.totalRatings || 0), 0),
    activeUsers: 8127, // This would come from a dedicated endpoint in a real app
    averageRating: stores.length > 0 
      ? (stores.reduce((acc, store) => acc + parseFloat(store.averageRating || "0"), 0) / stores.length).toFixed(1)
      : "0",
  };

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Trusted by Thousands</h2>
          <p className="text-lg text-gray-600">Join our growing community of store reviewers</p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2" data-testid="text-total-stores">
              {stats.totalStores.toLocaleString()}
            </div>
            <div className="text-gray-600">Stores Listed</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-bold text-secondary-500 mb-2" data-testid="text-total-reviews">
              {stats.totalReviews.toLocaleString()}
            </div>
            <div className="text-gray-600">Reviews Posted</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-bold text-success mb-2" data-testid="text-active-users">
              {stats.activeUsers.toLocaleString()}
            </div>
            <div className="text-gray-600">Active Users</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-bold text-warning mb-2" data-testid="text-average-rating">
              {stats.averageRating}
            </div>
            <div className="text-gray-600">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
