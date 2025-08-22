import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Coffee, ShoppingBag, Utensils, Car } from "lucide-react";

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // TODO: Implement search functionality
      console.log("Searching for:", searchQuery);
    }
  };

  const popularCategories = [
    { name: "Restaurants", icon: Utensils, color: "text-warning" },
    { name: "Retail", icon: ShoppingBag, color: "text-success" },
    { name: "Cafes", icon: Coffee, color: "text-secondary-600" },
    { name: "Automotive", icon: Car, color: "text-primary-600" },
  ];

  return (
    <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-700 mb-6">
            Discover & Rate
            <span className="text-secondary-500 block md:inline md:ml-4">Amazing Stores</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Find the best stores in your area, read authentic reviews, and share your experiences with the community.
          </p>
          
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <div className="relative w-full sm:w-96">
              <Input
                type="text"
                placeholder="Search stores, categories, or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 shadow-md"
                data-testid="input-hero-search"
              />
              <Search className="absolute left-4 top-5 h-5 w-5 text-gray-400" />
            </div>
            <Button
              type="submit"
              size="lg"
              className="px-8 py-4 rounded-xl text-lg shadow-md"
              data-testid="button-hero-search"
            >
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </form>
          
          <div className="flex flex-wrap justify-center gap-3">
            {popularCategories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Badge
                  key={category.name}
                  variant="secondary"
                  className="bg-white px-4 py-2 text-gray-700 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  data-testid={`badge-category-${category.name.toLowerCase()}`}
                >
                  <IconComponent className={`h-4 w-4 mr-2 ${category.color}`} />
                  {category.name}
                </Badge>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
