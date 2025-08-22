import { useQuery } from "@tanstack/react-query";
import StoreCard from "./store-card";
import { Store } from "@shared/schema";

interface FeaturedStoresProps {
  onStoreClick: (store: Store) => void;
}

export default function FeaturedStores({ onStoreClick }: FeaturedStoresProps) {
  const { data: stores = [], isLoading } = useQuery<Store[]>({
    queryKey: ["/api/stores/featured"],
  });

  if (isLoading) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Stores</h2>
            <p className="text-lg text-gray-600">Highly rated stores recommended by our community</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-surface rounded-xl shadow-md animate-pulse">
                <div className="w-full h-48 bg-gray-300 rounded-t-xl"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-300 rounded mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded mb-4"></div>
                  <div className="h-16 bg-gray-300 rounded mb-4"></div>
                  <div className="h-10 bg-gray-300 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Stores</h2>
          <p className="text-lg text-gray-600">Highly rated stores recommended by our community</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stores.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              onClick={() => onStoreClick(store)}
            />
          ))}
        </div>

        {stores.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No featured stores available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}
