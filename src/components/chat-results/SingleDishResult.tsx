
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";

interface SingleDishData {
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

interface SingleDishResultProps {
  data: SingleDishData;
  onShowShoppingList: () => void;
}

export function SingleDishResult({ data, onShowShoppingList }: SingleDishResultProps) {
  const handleViewDetail = () => {
    // Navigate to recipe detail page
    console.log("View recipe detail for:", data.name);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Thực đơn 1 món</span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleViewDetail}
              className="flex items-center gap-1"
            >
              <Eye className="h-4 w-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="w-32 h-24 bg-slate-200 rounded-lg overflow-hidden flex-shrink-0">
              <img 
                src={data.image} 
                alt={data.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 space-y-2">
              <h3 className="font-semibold text-lg">{data.name}</h3>
              
              {/* Macros */}
              <div className="flex gap-2 flex-wrap">
                <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                  {data.calories} kcal
                </Badge>
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                  {data.macros.carbs}g Carbs
                </Badge>
                <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-100">
                  {data.macros.protein}g Protein
                </Badge>
                <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                  {data.macros.fat}g Fat
                </Badge>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                  {data.macros.fiber}g Fiber
                </Badge>
              </div>
              
              {/* Ingredients Preview */}
              <div>
                <p className="text-sm text-muted-foreground mb-1">Nguyên liệu chính:</p>
                <div className="text-sm">
                  {data.ingredients.slice(0, 3).map((ingredient, index) => (
                    <span key={index}>
                      {ingredient.name} ({ingredient.amount}{ingredient.unit})
                      {index < Math.min(data.ingredients.length, 3) - 1 && ", "}
                    </span>
                  ))}
                  {data.ingredients.length > 3 && "..."}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
