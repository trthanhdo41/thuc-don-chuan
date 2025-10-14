import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, ChefHat, Calendar, Clock, Users, Trash2, Info, Pencil } from "lucide-react";

interface FavoriteRecipe {
  id: number;
  name: string;
  image: string;
  rating: number;
  prepTime: number;
  cookTime: number;
  addedAt: Date;
}

interface SavedMealPlan {
  id: string;
  name: string;
  type: 'single' | 'daily' | 'weekly';
  data: any;
  savedAt: Date;
}

interface FavoritesSectionProps {
  onRecipeClick?: (recipeId: number) => void;
}

export function FavoritesSection({ onRecipeClick }: FavoritesSectionProps) {
  const [favoriteRecipes, setFavoriteRecipes] = useState<FavoriteRecipe[]>([]);
  const [savedMealPlans, setSavedMealPlans] = useState<SavedMealPlan[]>([]);
  const [isRenameDialogOpen, setIsRenameDialogOpen] = useState(false);
  const [renamingPlan, setRenamingPlan] = useState<SavedMealPlan | null>(null);
  const [newPlanName, setNewPlanName] = useState("");

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('favoriteRecipes');
    if (savedFavorites) {
      const parsedFavorites = JSON.parse(savedFavorites).map((item: any) => ({
        ...item,
        addedAt: new Date(item.addedAt)
      }));
      setFavoriteRecipes(parsedFavorites);
    }

    const savedPlans = localStorage.getItem('savedMealPlans');
    if (savedPlans) {
      const parsedPlans = JSON.parse(savedPlans).map((item: any) => ({
        ...item,
        savedAt: new Date(item.savedAt)
      }));
      setSavedMealPlans(parsedPlans);
    }
  }, []);

  const removeFavoriteRecipe = (id: number) => {
    const updatedFavorites = favoriteRecipes.filter(recipe => recipe.id !== id);
    setFavoriteRecipes(updatedFavorites);
    localStorage.setItem('favoriteRecipes', JSON.stringify(updatedFavorites));
  };

  const removeSavedMealPlan = (id: string) => {
    const updatedPlans = savedMealPlans.filter(plan => plan.id !== id);
    setSavedMealPlans(updatedPlans);
    localStorage.setItem('savedMealPlans', JSON.stringify(updatedPlans));
  };

  const openRenameDialog = (plan: SavedMealPlan) => {
    setRenamingPlan(plan);
    setNewPlanName(plan.name);
    setIsRenameDialogOpen(true);
  };

  const handleRenamePlan = () => {
    if (!renamingPlan || !newPlanName.trim()) return;
    
    const updatedPlans = savedMealPlans.map(plan =>
      plan.id === renamingPlan.id
        ? { ...plan, name: newPlanName.trim() }
        : plan
    );
    setSavedMealPlans(updatedPlans);
    localStorage.setItem('savedMealPlans', JSON.stringify(updatedPlans));
    setIsRenameDialogOpen(false);
    setRenamingPlan(null);
    setNewPlanName("");
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMealPlanIcon = (type: string) => {
    switch (type) {
      case 'single':
        return <ChefHat className="h-4 w-4" />;
      case 'daily':
        return <Calendar className="h-4 w-4" />;
      case 'weekly':
        return <Users className="h-4 w-4" />;
      default:
        return <ChefHat className="h-4 w-4" />;
    }
  };

  const getMealPlanTypeText = (type: string) => {
    switch (type) {
      case 'single':
        return 'Món đơn';
      case 'daily':
        return 'Thực đơn ngày';
      case 'weekly':
        return 'Meal prep tuần';
      default:
        return 'Thực đơn';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Yêu thích</h1>
        <p className="text-muted-foreground">
          Quản lý món ăn và thực đơn yêu thích của bạn
        </p>
      </div>

      <Tabs defaultValue="recipes" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="recipes" className="flex items-center space-x-2">
            <Heart className="h-4 w-4" />
            <span>Món ăn yêu thích</span>
          </TabsTrigger>
          <TabsTrigger value="meal-plans" className="flex items-center space-x-2">
            <ChefHat className="h-4 w-4" />
            <span>Thực đơn đã lưu</span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-3.5 w-3.5 ml-1 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs">Thực đơn đã lưu sẽ không xem được khi tài khoản đã hết hạn đăng ký</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="recipes" className="mt-6">
          <div className="space-y-4">
            {favoriteRecipes.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Heart className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-medium text-muted-foreground">Chưa có món ăn yêu thích</p>
                  <p className="text-sm text-muted-foreground">Thêm món ăn yêu thích từ thư viện</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {favoriteRecipes.map((recipe) => (
                  <Card key={recipe.id} className="group hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img
                        src={recipe.image}
                        alt={recipe.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <Button
                        size="sm"
                        variant="destructive"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeFavoriteRecipe(recipe.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{recipe.name}</h3>
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                        <div className="flex items-center space-x-1">
                          <span>⭐</span>
                          <span>{recipe.rating}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{recipe.prepTime + recipe.cookTime}p</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">
                        Đã thêm: {formatDate(recipe.addedAt)}
                      </p>
                      <Button 
                        className="w-full" 
                        onClick={() => onRecipeClick?.(recipe.id)}
                      >
                        Xem chi tiết
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="meal-plans" className="mt-6">
          <div className="space-y-4">
            {savedMealPlans.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <ChefHat className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-medium text-muted-foreground">Chưa có thực đơn đã lưu</p>
                  <p className="text-sm text-muted-foreground">Lưu thực đơn từ tính năng chat với trợ lý</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedMealPlans.map((plan) => (
                  <Card key={plan.id} className="group hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <div className="flex items-center space-x-2">
                        {getMealPlanIcon(plan.type)}
                        <div>
                          <CardTitle className="text-lg">{plan.name}</CardTitle>
                          <Badge variant="outline">{getMealPlanTypeText(plan.type)}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => openRenameDialog(plan)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => removeSavedMealPlan(plan.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        Đã lưu: {formatDate(plan.savedAt)}
                      </p>
                      <div className="space-y-2">
                        <Button className="w-full" variant="outline">
                          Xem thực đơn
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={isRenameDialogOpen} onOpenChange={setIsRenameDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Đổi tên thực đơn</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="plan-name">Tên thực đơn</Label>
              <Input
                id="plan-name"
                value={newPlanName}
                onChange={(e) => setNewPlanName(e.target.value)}
                placeholder="Nhập tên mới cho thực đơn"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsRenameDialogOpen(false)}>
              Hủy
            </Button>
            <Button onClick={handleRenamePlan}>
              Lưu
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Utility function to add favorite recipe
export const addFavoriteRecipe = (recipe: Omit<FavoriteRecipe, 'addedAt'>) => {
  const newFavorite: FavoriteRecipe = {
    ...recipe,
    addedAt: new Date(),
  };

  const savedFavorites = localStorage.getItem('favoriteRecipes');
  const currentFavorites: FavoriteRecipe[] = savedFavorites ? JSON.parse(savedFavorites) : [];
  
  // Check if already exists
  if (currentFavorites.find(fav => fav.id === recipe.id)) {
    return;
  }
  
  const updatedFavorites = [newFavorite, ...currentFavorites];
  localStorage.setItem('favoriteRecipes', JSON.stringify(updatedFavorites));
};

// Utility function to save meal plan
export const saveMealPlan = (plan: Omit<SavedMealPlan, 'id' | 'savedAt'>) => {
  const newPlan: SavedMealPlan = {
    ...plan,
    id: Date.now().toString(),
    savedAt: new Date(),
  };

  const savedPlans = localStorage.getItem('savedMealPlans');
  const currentPlans: SavedMealPlan[] = savedPlans ? JSON.parse(savedPlans) : [];
  
  const updatedPlans = [newPlan, ...currentPlans];
  localStorage.setItem('savedMealPlans', JSON.stringify(updatedPlans));
};