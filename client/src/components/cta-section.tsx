import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Star, Plus } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="py-16 bg-primary-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to Share Your Experience?
        </h2>
        <p className="text-xl text-primary-100 mb-8">
          Help others discover great stores by sharing your honest reviews and ratings.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/auth">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary-600 hover:bg-gray-50 px-8 py-4 text-lg shadow-md"
              data-testid="button-write-review"
            >
              <Star className="w-5 h-5 mr-2" />
              Write a Review
            </Button>
          </Link>
          <Link href="/auth">
            <Button
              size="lg"
              variant="outline"
              className="bg-primary-700 text-white border-primary-500 hover:bg-primary-800 px-8 py-4 text-lg"
              data-testid="button-add-store"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Your Store
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
