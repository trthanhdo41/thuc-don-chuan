import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Clock, ChefHat, Heart, Play } from "lucide-react";
import { addHistoryItem } from "./HistorySection";
import { addFavoriteRecipe } from "./FavoritesSection";
import { toast } from "sonner";

const categories = [
  "sáng", "trưa", "chiều", "tối", 
  "gà", "bò", "lợn", "hải sản", 
  "chay", "fastfood", "tráng miệng", "sốt"
];

const foodPosts = [
  {
    id: 1,
    name: "Tên món ăn dễ ở đây",
    image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
    rating: 4.91,
    reviews: 120,
    prepTime: "5p chuẩn bị",
    cookTime: "5p nấu",
    category: "Techno",
    subcategory: "Safe for women"
  },
  {
    id: 2,
    name: "Summer Night Festival",
    image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
    rating: 4.85,
    reviews: 89,
    prepTime: "Lun. 24",
    cookTime: "20h - 3h",
    category: "Techno",
    subcategory: "Festival"
  },
  {
    id: 3,
    name: "Món ăn đặc biệt",
    image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
    rating: 4.75,
    reviews: 95,
    prepTime: "10p chuẩn bị",
    cookTime: "15p nấu",
    category: "Delicious",
    subcategory: "Quick meal"
  },
  {
    id: 4,
    name: "Công thức nấu ăn",
    image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
    rating: 4.92,
    reviews: 156,
    prepTime: "8p chuẩn bị",
    cookTime: "12p nấu",
    category: "Traditional",
    subcategory: "Healthy"
  }
];

interface LibrarySectionProps {
  onRecipeClick?: (recipeId: number) => void;
  showFavorites?: boolean;
  onShowFavorites?: (show: boolean) => void;
}

export function LibrarySection({ onRecipeClick, showFavorites = false, onShowFavorites }: LibrarySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<Set<number>>(new Set());

  const toggleFavorite = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    const recipe = foodPosts.find(post => post.id === id);
    
    setFavoriteIds(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
        toast.success("Đã xóa khỏi yêu thích");
      } else {
        newFavorites.add(id);
        if (recipe) {
          // Add to favorites
          addFavoriteRecipe({
            id: recipe.id,
            name: recipe.name,
            image: recipe.image,
            rating: recipe.rating,
            prepTime: parseInt(recipe.prepTime.split('p')[0]) || 5,
            cookTime: parseInt(recipe.cookTime.split('p')[0]) || 10
          });
          
          // Track in history
          addHistoryItem({
            type: 'library-view',
            title: 'Đã thêm món ăn yêu thích',
            description: `Đã thêm "${recipe.name}" vào danh sách yêu thích`,
            details: { recipeId: recipe.id, recipeName: recipe.name }
          });
          
          toast.success("Đã thêm vào yêu thích");
        }
      }
      return newFavorites;
    });
  };

  const filteredPosts = showFavorites 
    ? foodPosts.filter(post => favoriteIds.has(post.id))
    : foodPosts;

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">{showFavorites ? "Sản phẩm yêu thích" : "Thư viện"}</h1>
          <Button
            variant={showFavorites ? "default" : "outline"}
            onClick={() => onShowFavorites?.(!showFavorites)}
            className="flex items-center gap-2"
          >
            <Heart className={`h-4 w-4 ${showFavorites ? "fill-current" : ""}`} />
            Sản phẩm yêu thích
          </Button>
        </div>
        
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(null)}
            className="text-xs"
          >
            Tất cả
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="text-xs capitalize"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Food Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPosts.map((post) => (
          <Card 
            key={post.id} 
            className="overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1 relative"
            onClick={() => {
              // Track library view in history
              addHistoryItem({
                type: 'library-view',
                title: 'Xem món ăn trong thư viện',
                description: `Đã xem chi tiết "${post.name}"`,
                details: { recipeId: post.id, recipeName: post.name }
              });
              
              onRecipeClick?.(post.id);
            }}
          >
            {/* Gradient border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" style={{ padding: '2px' }}>
              <div className="w-full h-full bg-card rounded-lg" />
            </div>
            <div className="relative z-10">
            <div className="relative">
              {/* Food Image */}
              <div className="aspect-video bg-slate-200 relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                
                {/* Tags - Top Left */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  <Badge className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-2 py-1">
                    Library
                  </Badge>
                  <Badge className="bg-green-500 hover:bg-green-600 text-white text-xs px-2 py-1">
                    Free
                  </Badge>
                </div>

                {/* Heart Icon - Top Right */}
                <div className="absolute top-2 right-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm"
                    onClick={(e) => toggleFavorite(e, post.id)}
                  >
                    <Heart className={`h-4 w-4 ${favoriteIds.has(post.id) ? "fill-red-500 text-red-500" : "text-white"}`} />
                  </Button>
                </div>

                {/* Category Labels - Bottom of Image */}
                <div className="absolute bottom-2 left-2 flex gap-2">
                  <Badge variant="secondary" className="text-xs bg-black/50 text-white hover:bg-black/60">
                    {post.category}
                  </Badge>
                  <Badge variant="secondary" className="text-xs bg-black/50 text-white hover:bg-black/60">
                    {post.subcategory}
                  </Badge>
                  <Badge variant="secondary" className="text-xs bg-black/50 text-white hover:bg-black/60">
                    3.2 km
                  </Badge>
                </div>

                {/* YouTube Icon - Bottom Right */}
                <div className="absolute bottom-2 right-2">
                  <div className="bg-red-600 rounded p-1">
                    <Play className="h-3 w-3 text-white fill-white" />
                  </div>
                </div>
              </div>
            </div>

            <CardContent className="p-4">
              <div className="space-y-2">
                {/* Food Name */}
                <h3 className="font-semibold text-sm leading-tight line-clamp-2">
                  {post.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{post.rating}</span>
                  <span className="text-xs text-muted-foreground">({post.reviews})</span>
                </div>

                {/* Time Information */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{post.prepTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ChefHat className="h-3 w-3" />
                    <span>{post.cookTime}</span>
                  </div>
                </div>
              </div>
            </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}