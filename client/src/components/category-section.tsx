import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Utensils, 
  ShoppingBag, 
  Coffee, 
  Car, 
  Heart, 
  Sparkles,
  Store as StoreIcon
} from "lucide-react";
import { Category } from "@shared/schema";

const categoryIcons = {
  "fas fa-utensils": Utensils,
  "fas fa-shopping-bag": ShoppingBag,
  "fas fa-coffee": Coffee,
  "fas fa-car": Car,
  "fas fa-heartbeat": Heart,
  "fas fa-spa": Sparkles,
};

const categoryColors = {
  "Restaurants": "text-warning bg-warning/10 group-hover:bg-warning/20",
  "Retail": "text-success bg-success/10 group-hover:bg-success/20",
  "Cafes": "text-secondary-600 bg-secondary-500/10 group-hover:bg-secondary-500/20",
  "Automotive": "text-primary-600 bg-primary-600/10 group-hover:bg-primary-600/20",
  "Health": "text-red-500 bg-red-500/10 group-hover:bg-red-500/20",
  "Beauty": "text-purple-600 bg-purple-600/10 group-hover:bg-purple-600/20",
};

export default function CategorySection() {
  const { data: categories = [], isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse by Category</h2>
            <p className="text-lg text-gray-600">Find stores in your favorite categories</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4"></div>
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse by Category</h2>
          <p className="text-lg text-gray-600">Find stores in your favorite categories</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {categories.map((category) => {
            const IconComponent = categoryIcons[category.icon as keyof typeof categoryIcons] || StoreIcon;
            const colorClasses = categoryColors[category.name as keyof typeof categoryColors] || "text-gray-600 bg-gray-100 group-hover:bg-gray-200";
            
            return (
              <Card
                key={category.id}
                className="hover:shadow-md transition-shadow cursor-pointer group"
                data-testid={`card-category-${category.name.toLowerCase()}`}
              >
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors ${colorClasses}`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2" data-testid={`text-category-name-${category.id}`}>
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500" data-testid={`text-category-count-${category.id}`}>
                    {category.storeCount} stores
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {categories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No categories available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}
