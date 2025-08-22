import NavigationHeader from "@/components/navigation-header";
import HeroSection from "@/components/hero-section";
import FeaturedStores from "@/components/featured-stores";
import CategorySection from "@/components/category-section";
import StatsSection from "@/components/stats-section";
import CtaSection from "@/components/cta-section";
import Footer from "@/components/footer";
import StoreDetailModal from "@/components/store-detail-modal";
import RatingModal from "@/components/rating-modal";
import { useState } from "react";
import { Store } from "@shared/schema";

export default function HomePage() {
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [ratingStore, setRatingStore] = useState<Store | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      <main>
        <HeroSection />
        <FeaturedStores onStoreClick={setSelectedStore} />
        <CategorySection />
        <StatsSection />
        <CtaSection />
      </main>
      <Footer />
      
      {selectedStore && (
        <StoreDetailModal
          store={selectedStore}
          onClose={() => setSelectedStore(null)}
          onRate={() => {
            setRatingStore(selectedStore);
            setSelectedStore(null);
          }}
        />
      )}
      
      {ratingStore && (
        <RatingModal
          store={ratingStore}
          onClose={() => setRatingStore(null)}
        />
      )}
    </div>
  );
}
