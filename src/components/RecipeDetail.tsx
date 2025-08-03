import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { 
  Clock, 
  ChefHat, 
  Scale, 
  Utensils,
  Settings,
  Plus,
  Minus,
  Printer,
  Brain,
  ArrowRight
} from "lucide-react";

interface RecipeDetailProps {
  recipeId?: number;
}

export function RecipeDetail({ recipeId = 1 }: RecipeDetailProps) {
  const [macroAdjustment, setMacroAdjustment] = useState(0); // -40% to +80% (steps of 8%)
  const [servings, setServings] = useState(1);

  // Base nutrition values (for 1 serving at 0% adjustment)
  const baseNutrition = {
    calories: 432,
    carbs: 45,
    protein: 28,
    fat: 12,
    fiber: 8,
    sodium: 650,
    sugar: 6
  };

  // Calculate adjusted values based on macro slider
  const getAdjustedValue = (baseValue: number) => {
    const adjustmentPercent = macroAdjustment * 8; // Each step is 8%
    return Math.round(baseValue * (1 + adjustmentPercent / 100));
  };

  const adjustedNutrition = {
    calories: getAdjustedValue(baseNutrition.calories),
    carbs: getAdjustedValue(baseNutrition.carbs),
    protein: getAdjustedValue(baseNutrition.protein),
    fat: getAdjustedValue(baseNutrition.fat),
    fiber: getAdjustedValue(baseNutrition.fiber),
    sodium: getAdjustedValue(baseNutrition.sodium),
    sugar: getAdjustedValue(baseNutrition.sugar)
  };

  const ingredients = {
    main: [
      { name: "Bún gạo lứt", amount: 80, unit: "g" },
      { name: "Thịt bò thái lát", amount: 120, unit: "g" },
      { name: "Tôm sú", amount: 60, unit: "g" }
    ],
    vegetables: [
      { name: "Rau sống (xà lách, húng quế)", amount: 50, unit: "g" },
      { name: "Dưa chuột", amount: 30, unit: "g" },
      { name: "Cà rốt", amount: 25, unit: "g" },
      { name: "Đậu phộng rang", amount: 15, unit: "g", unavailable: true },
      { name: "Nước mắm", amount: 2, unit: "muỗng canh" },
      { name: "Chanh tươi", amount: 1, unit: "muỗng canh" }
    ]
  };

  const getIngredientAmount = (baseAmount: number) => {
    const adjustedAmount = getAdjustedValue(baseAmount);
    return Math.round(adjustedAmount * servings);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Hero Section */}
      <Card className="overflow-hidden">
        <div className="aspect-video bg-slate-200 relative overflow-hidden group">
          <img 
            src="/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png" 
            alt="Bún gạo lứt và bò"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        
        <CardContent className="p-6">
          <h1 className="text-3xl font-bold mb-4">Bún gạo lứt và bò</h1>
          
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>⏱️ 15 phút</span>
            </div>
            <div className="flex items-center gap-1">
              <ChefHat className="h-4 w-4" />
              <span>🔥 15 phút</span>
            </div>
            <div className="flex items-center gap-1">
              <Utensils className="h-4 w-4" />
              <span>🍽️ 1 khẩu phần</span>
            </div>
            <div className="flex items-center gap-1">
              <Scale className="h-4 w-4" />
              <span>⚖️ 223gr</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Macro Adjuster */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="h-5 w-5" />
                <h2 className="text-lg font-semibold">Chỉnh Calo & Macro</h2>
              </div>
              
              <div className="space-y-4">
                <div className="px-4">
                  <Slider
                    value={[macroAdjustment]}
                    onValueChange={(value) => setMacroAdjustment(value[0])}
                    min={-5}
                    max={10}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>-40%</span>
                    <span>0%</span>
                    <span>+80%</span>
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-sm font-medium">
                      Điều chỉnh: {macroAdjustment > 0 ? '+' : ''}{macroAdjustment * 8}%
                    </span>
                  </div>
                </div>

                {/* Real-time Macro Display */}
                <div className="grid grid-cols-5 gap-2 text-center">
                  <div className="bg-orange-50 text-orange-700 p-2 rounded">
                    <div className="text-xs">Calories</div>
                    <div className="font-bold">{adjustedNutrition.calories}</div>
                    <div className="text-xs">kcal</div>
                  </div>
                  <div className="bg-blue-50 text-blue-700 p-2 rounded">
                    <div className="text-xs">Carbs</div>
                    <div className="font-bold">{adjustedNutrition.carbs}</div>
                    <div className="text-xs">g</div>
                  </div>
                  <div className="bg-green-50 text-green-700 p-2 rounded">
                    <div className="text-xs">Protein</div>
                    <div className="font-bold">{adjustedNutrition.protein}</div>
                    <div className="text-xs">g</div>
                  </div>
                  <div className="bg-red-50 text-red-700 p-2 rounded">
                    <div className="text-xs">Fat</div>
                    <div className="font-bold">{adjustedNutrition.fat}</div>
                    <div className="text-xs">g</div>
                  </div>
                  <div className="bg-cyan-50 text-cyan-700 p-2 rounded">
                    <div className="text-xs">Fiber</div>
                    <div className="font-bold">{adjustedNutrition.fiber}</div>
                    <div className="text-xs">g</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Serving Selector */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Utensils className="h-5 w-5" />
                <h2 className="text-lg font-semibold">Số lượng khẩu phần</h2>
              </div>
              
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setServings(Math.max(1, servings - 1))}
                  disabled={servings <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={servings}
                    onChange={(e) => setServings(Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))}
                    className="w-20 text-center"
                    min="1"
                    max="10"
                  />
                  <span className="text-sm text-muted-foreground">khẩu phần</span>
                </div>
                
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setServings(Math.min(10, servings + 1))}
                  disabled={servings >= 10}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Ingredients */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <ChefHat className="h-5 w-5" />
                <h2 className="text-lg font-semibold">Nguyên liệu</h2>
              </div>
              
              <div className="space-y-6">
                {/* Phần chính */}
                <div>
                  <h3 className="font-medium mb-3">Phần chính</h3>
                  <div className="space-y-2">
                    {ingredients.main.map((ingredient, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-border">
                        <span>{ingredient.name}</span>
                        <span className="font-medium">
                          {getIngredientAmount(ingredient.amount)} {ingredient.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rau củ & gia vị */}
                <div>
                  <h3 className="font-medium mb-3">Rau củ & gia vị</h3>
                  <div className="space-y-2">
                    {ingredients.vegetables.map((ingredient, index) => (
                      <div 
                        key={index} 
                        className={`flex justify-between items-center py-2 border-b border-border ${
                          ingredient.unavailable ? 'bg-yellow-50 px-2 rounded' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{ingredient.name}</span>
                          {ingredient.unavailable && (
                            <Badge variant="outline" className="text-xs bg-yellow-100 text-yellow-700">
                              ⚠️ Không có sẵn
                            </Badge>
                          )}
                        </div>
                        <span className="font-medium">
                          {getIngredientAmount(ingredient.amount)} {ingredient.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cooking Instructions - Hidden in print */}
          <Card className="print:block">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <ChefHat className="h-5 w-5" />
                <h2 className="text-lg font-semibold">Hướng dẫn nấu ăn</h2>
              </div>
              
              <div className="space-y-6">
                {/* Bước chuẩn bị */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-sm font-medium">
                      1
                    </div>
                    <h3 className="font-medium">Bước chuẩn bị</h3>
                  </div>
                  <ol className="list-decimal list-inside space-y-2 text-sm ml-8">
                    <li>Ngâm bún gạo lứt trong nước ấm 15 phút để mềm</li>
                    <li>Rửa sạch thịt bò và cắt thành miếng mỏng</li>
                    <li>Tôm bóc vỏ, khử tôm tươi và rửa sạch</li>
                  </ol>
                </div>

                {/* Bước sơ chế */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-medium">
                      2
                    </div>
                    <h3 className="font-medium">Bước sơ chế</h3>
                  </div>
                  <ol className="list-decimal list-inside space-y-2 text-sm ml-8">
                    <li>Ướp thịt bò với chút nước mắm và tiêu trong 10 phút</li>
                    <li>Rau sống rửa sạch, để ráo nước</li>
                    <li>Cà rốt thái sợi mỏng, dưa chuột thái lát</li>
                  </ol>
                </div>

                {/* Bước nấu */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-red-100 text-red-700 rounded-full flex items-center justify-center text-sm font-medium">
                      3
                    </div>
                    <h3 className="font-medium">Bước nấu</h3>
                  </div>
                  <ol className="list-decimal list-inside space-y-2 text-sm ml-8">
                    <li>Luộc tôm trong nước sôi 2-3 phút cho chín, vớt ra</li>
                    <li>Xào thịt bò trên chảo nóng 3-4 phút cho chín tái</li>
                    <li>Trụng bún qua nước sôi 1 phút, vớt ra để ráo</li>
                    <li>Pha nước chấm từ nước mắm, chanh, đường và ớt</li>
                  </ol>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Nutrition Facts Sidebar */}
        <div className="space-y-6">
          {/* Nutrition Facts */}
          <Card className="border-2 border-gray-900">
            <CardContent className="p-4 font-mono">
              <div className="text-center border-b-4 border-gray-900 pb-2 mb-3">
                <h3 className="text-2xl font-bold">Nutrition Facts</h3>
                <p className="text-sm">Khẩu phần: 1 (sau khi điều chỉnh)</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center border-b-2 border-gray-900 pb-1">
                  <span className="text-lg font-bold">Calories</span>
                  <span className="text-2xl font-bold">{adjustedNutrition.calories}</span>
                </div>
                
                <div className="text-right text-sm font-semibold mb-2">% Daily Value*</div>
                
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="font-semibold">Total Fat</span>
                    <span className="font-bold">{adjustedNutrition.fat}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Total Carbohydrate</span>
                    <span className="font-bold">{adjustedNutrition.carbs}g</span>
                  </div>
                  <div className="flex justify-between ml-4">
                    <span>Dietary Fiber</span>
                    <span>{adjustedNutrition.fiber}g</span>
                  </div>
                  <div className="flex justify-between ml-4">
                    <span>Total Sugars</span>
                    <span>{adjustedNutrition.sugar}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Protein</span>
                    <span className="font-bold">{adjustedNutrition.protein}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sodium</span>
                    <span>{adjustedNutrition.sodium}mg</span>
                  </div>
                </div>
                
                <div className="border-t border-gray-900 pt-2 text-xs">
                  * Percent Daily Values are based on a 2,000 calorie diet.
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <Card>
            <CardContent className="p-6 text-center space-y-4">
              <p className="text-sm text-muted-foreground">
                Mỗi tuần mất hàng giờ chỉ để nghĩ xem hôm nay ăn gì?
              </p>
              
              <Button className="w-full bg-slate-800 hover:bg-slate-900 text-white">
                <Brain className="mr-2 h-4 w-4" />
                🧠 Hãy để Trợ lý AI lo!
              </Button>
              
              <p className="text-xs text-muted-foreground">
                👉 Bấm để cá nhân hoá thực đơn theo sở thích và chỉ số cơ thể của bạn
              </p>
            </CardContent>
          </Card>

          {/* Print Button */}
          <Button 
            onClick={handlePrint}
            variant="outline" 
            className="w-full"
          >
            <Printer className="mr-2 h-4 w-4" />
            In công thức
          </Button>
        </div>
      </div>

    </div>
  );
}