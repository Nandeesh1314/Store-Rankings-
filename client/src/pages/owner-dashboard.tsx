import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import NavigationHeader from "@/components/navigation-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Store, Star, Plus, Eye, Edit, MapPin, Phone, Globe } from "lucide-react";
import { Store as StoreType, insertStoreSchema } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const storeFormSchema = insertStoreSchema.extend({
  category: z.string().min(1, "Category is required"),
});

type StoreForm = z.infer<typeof storeFormSchema>;

export default function OwnerDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isAddingStore, setIsAddingStore] = useState(false);

  const { data: myStores = [] } = useQuery<StoreType[]>({
    queryKey: ["/api/users", user?.id, "stores"],
    enabled: !!user?.id,
  });

  const addStoreMutation = useMutation({
    mutationFn: async (data: StoreForm) => {
      const res = await apiRequest("POST", "/api/stores", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users", user?.id, "stores"] });
      setIsAddingStore(false);
      toast({
        title: "Store added",
        description: "Your store has been successfully added.",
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

  const storeForm = useForm<StoreForm>({
    resolver: zodResolver(storeFormSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "",
      address: "",
      phone: "",
      website: "",
      imageUrl: "",
      ownerId: user?.id || "",
    },
  });

  const onSubmit = (data: StoreForm) => {
    addStoreMutation.mutate({ ...data, ownerId: user?.id || "" });
  };

  const stats = {
    totalStores: myStores.length,
    activeStores: myStores.filter(store => store.isActive).length,
    averageRating: myStores.length > 0 
      ? (myStores.reduce((acc, store) => acc + parseFloat(store.averageRating || "0"), 0) / myStores.length).toFixed(1)
      : "0",
    totalReviews: myStores.reduce((acc, store) => acc + (store.totalRatings || 0), 0),
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Store Dashboard</h1>
            <p className="text-gray-600">Manage your stores and view performance</p>
          </div>
          
          <Dialog open={isAddingStore} onOpenChange={setIsAddingStore}>
            <DialogTrigger asChild>
              <Button data-testid="button-add-store">
                <Plus className="h-4 w-4 mr-2" />
                Add Store
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Store</DialogTitle>
              </DialogHeader>
              <form onSubmit={storeForm.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Store Name</Label>
                    <Input
                      id="name"
                      data-testid="input-store-name"
                      {...storeForm.register("name")}
                      placeholder="Enter store name"
                    />
                    {storeForm.formState.errors.name && (
                      <p className="text-sm text-destructive">
                        {storeForm.formState.errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select onValueChange={(value) => storeForm.setValue("category", value)}>
                      <SelectTrigger data-testid="select-store-category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Restaurants">Restaurants</SelectItem>
                        <SelectItem value="Retail">Retail</SelectItem>
                        <SelectItem value="Cafes">Cafes</SelectItem>
                        <SelectItem value="Automotive">Automotive</SelectItem>
                        <SelectItem value="Health">Health</SelectItem>
                        <SelectItem value="Beauty">Beauty</SelectItem>
                      </SelectContent>
                    </Select>
                    {storeForm.formState.errors.category && (
                      <p className="text-sm text-destructive">
                        {storeForm.formState.errors.category.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    data-testid="textarea-store-description"
                    {...storeForm.register("description")}
                    placeholder="Describe your store"
                    rows={3}
                  />
                  {storeForm.formState.errors.description && (
                    <p className="text-sm text-destructive">
                      {storeForm.formState.errors.description.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    data-testid="input-store-address"
                    {...storeForm.register("address")}
                    placeholder="Store address"
                  />
                  {storeForm.formState.errors.address && (
                    <p className="text-sm text-destructive">
                      {storeForm.formState.errors.address.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone (Optional)</Label>
                    <Input
                      id="phone"
                      data-testid="input-store-phone"
                      {...storeForm.register("phone")}
                      placeholder="Phone number"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="website">Website (Optional)</Label>
                    <Input
                      id="website"
                      data-testid="input-store-website"
                      {...storeForm.register("website")}
                      placeholder="Website URL"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="imageUrl">Image URL (Optional)</Label>
                  <Input
                    id="imageUrl"
                    data-testid="input-store-image"
                    {...storeForm.register("imageUrl")}
                    placeholder="Image URL"
                  />
                </div>

                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsAddingStore(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" data-testid="button-submit-store" disabled={addStoreMutation.isPending}>
                    {addStoreMutation.isPending ? "Adding..." : "Add Store"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Stores</CardTitle>
              <Store className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-stores">{stats.totalStores}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Stores</CardTitle>
              <Store className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-active-stores">{stats.activeStores}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-average-rating">{stats.averageRating}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-reviews">{stats.totalReviews}</div>
            </CardContent>
          </Card>
        </div>

        {/* Stores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myStores.map((store) => (
            <Card key={store.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg" data-testid={`text-store-name-${store.id}`}>{store.name}</CardTitle>
                  <Badge variant={store.isActive ? "default" : "secondary"}>
                    {store.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{store.category}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{store.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span className="truncate">{store.address}</span>
                  </div>
                  {store.phone && (
                    <div className="flex items-center text-sm text-gray-500">
                      <Phone className="h-4 w-4 mr-2" />
                      <span>{store.phone}</span>
                    </div>
                  )}
                  {store.website && (
                    <div className="flex items-center text-sm text-gray-500">
                      <Globe className="h-4 w-4 mr-2" />
                      <span className="truncate">{store.website}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-warning fill-current" />
                    <span className="text-sm font-medium" data-testid={`text-store-rating-${store.id}`}>
                      {store.averageRating}
                    </span>
                    <span className="text-sm text-gray-500">
                      ({store.totalRatings} reviews)
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1" data-testid={`button-view-store-${store.id}`}>
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1" data-testid={`button-edit-store-${store.id}`}>
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {myStores.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Store className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No stores yet</h3>
              <p className="text-gray-600 mb-4">Get started by adding your first store.</p>
              <Button onClick={() => setIsAddingStore(true)} data-testid="button-add-first-store">
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Store
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
