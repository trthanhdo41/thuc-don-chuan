
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Clock } from "lucide-react";

interface MealData {
  mealType: string;
  name: string;
  image: string;
  calories: number;
  macros: {
    carbs: number;
    protein: number;
    fat: number;
    fiber: number;
  };
  ingredients: Array<{
    name: string;
    amount: number;
    unit: string;
  }>;
}

interface DailyMealPlanData {
  totalCalories: number;
  totalMacros: {
    carbs: number;
    protein: number;
    fat: number;
    fiber: number;
  };
  meals: MealData[];
}

interface DailyMealPlanProps {
  data: DailyMealPlanData;
  onShowShoppingList: () => void;
}

const getMealIcon = (mealType: string) => {
  switch (mealType.toLowerCase()) {
    case 'sáng': return '🌅';
    case 'trưa': return '☀️';
    case 'chiều': return '🌆';
    case 'tối': return '🌙';
    default: return '🍽️';
  }
};

export function DailyMealPlan({ data, onShowShoppingList }: DailyMealPlanProps) {
  const handleViewDetail = (mealName: string) => {
    console.log("View recipe detail for:", mealName);
  };

  return (
    <div className="space-y-4">
      {/* Daily Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Thực đơn 1 ngày
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-2 text-center">
            <div className="bg-orange-50 text-orange-700 p-2 rounded">
              <div className="text-xs">Tổng Calories</div>
              <div className="font-bold">{data.totalCalories}</div>
              <div className="text-xs">kcal</div>
            </div>
            <div className="bg-blue-50 text-blue-700 p-2 rounded">
              <div className="text-xs">Carbs</div>
              <div className="font-bold">{data.totalMacros.carbs}</div>
              <div className="text-xs">g</div>
            </div>
            <div className="bg-pink-50 text-pink-700 p-2 rounded">
              <div className="text-xs">Protein</div>
              <div className="font-bold">{data.totalMacros.protein}</div>
              <div className="text-xs">g</div>
            </div>
            <div className="bg-yellow-50 text-yellow-700 p-2 rounded">
              <div className="text-xs">Fat</div>
              <div className="font-bold">{data.totalMacros.fat}</div>
              <div className="text-xs">g</div>
            </div>
            <div className="bg-green-50 text-green-700 p-2 rounded">
              <div className="text-xs">Fiber</div>
              <div className="font-bold">{data.totalMacros.fiber}</div>
              <div className="text-xs">g</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Meals */}
      <div className="space-y-3">
        {data.meals.map((meal, index) => (
          <Card key={index}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-base">
                <div className="flex items-center gap-2">
                  <span>{getMealIcon(meal.mealType)}</span>
                  <span>{meal.mealType}</span>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleViewDetail(meal.name)}
                  className="flex items-center gap-1"
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="w-24 h-18 bg-slate-200 rounded-lg overflow-hidden flex-shrink-0">
                  <img 
                    src={meal.image} 
                    alt={meal.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 space-y-2">
                  <h4 className="font-medium">{meal.name}</h4>
                  
                  {/* Macros */}
                  <div className="flex gap-1 flex-wrap">
                    <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 text-xs">
                      {meal.calories} kcal
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-xs">
                      {meal.macros.carbs}g Carbs
                    </Badge>
                    <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-100 text-xs">
                      {meal.macros.protein}g Protein
                    </Badge>
                    <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 text-xs">
                      {meal.macros.fat}g Fat
                    </Badge>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs">
                      {meal.macros.fiber}g Fiber
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
