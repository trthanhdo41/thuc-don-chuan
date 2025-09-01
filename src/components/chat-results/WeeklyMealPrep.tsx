
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Calendar } from "lucide-react";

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
}

interface DayPlan {
  day: string;
  meals: MealData[];
}

interface WeeklyMealPrepData {
  totalCaloriesPerDay: number;
  dailyMacros: {
    carbs: number;
    protein: number;
    fat: number;
    fiber: number;
  };
  weeklyPlan: DayPlan[];
}

interface WeeklyMealPrepProps {
  data: WeeklyMealPrepData;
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

// Mock data for full week
const generateFullWeek = (baseData: WeeklyMealPrepData): DayPlan[] => {
  const days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
  const mealVariations = [
    { name: "Yến mạch với trái cây", calories: 320 },
    { name: "Bánh mì trứng", calories: 350 },
    { name: "Phở gà", calories: 380 },
    { name: "Cháo tôm", calories: 290 },
    { name: "Sandwich", calories: 340 },
    { name: "Bún bò", calories: 360 },
    { name: "Cơm tấm", calories: 400 }
  ];

  return days.map((day, dayIndex) => ({
    day,
    meals: [
      {
        mealType: "Sáng",
        name: mealVariations[dayIndex].name,
        image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
        calories: mealVariations[dayIndex].calories,
        macros: { carbs: 45, protein: 12, fat: 8, fiber: 6 }
      },
      {
        mealType: "Trưa",
        name: `Cơm gà luộc rau xanh ${dayIndex + 1}`,
        image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
        calories: 480,
        macros: { carbs: 52, protein: 35, fat: 15, fiber: 5 }
      },
      {
        mealType: "Tối",
        name: `Cá thu nướng salad ${dayIndex + 1}`,
        image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
        calories: baseData.totalCaloriesPerDay - mealVariations[dayIndex].calories - 480,
        macros: { carbs: 128, protein: 88, fat: 37, fiber: 19 }
      }
    ]
  }));
};

export function WeeklyMealPrep({ data, onShowShoppingList }: WeeklyMealPrepProps) {
  const fullWeekPlan = generateFullWeek(data);

  const handleViewDetail = (mealName: string) => {
    console.log("View recipe detail for:", mealName);
  };

  return (
    <div className="space-y-4">
      {/* Weekly Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Meal Prep cho 1 tuần
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-2 text-center mb-4">
            <div className="bg-orange-50 text-orange-700 p-2 rounded">
              <div className="text-xs">Calories/ngày</div>
              <div className="font-bold">{data.totalCaloriesPerDay}</div>
              <div className="text-xs">kcal</div>
            </div>
            <div className="bg-blue-50 text-blue-700 p-2 rounded">
              <div className="text-xs">Carbs/ngày</div>
              <div className="font-bold">{data.dailyMacros.carbs}</div>
              <div className="text-xs">g</div>
            </div>
            <div className="bg-pink-50 text-pink-700 p-2 rounded">
              <div className="text-xs">Protein/ngày</div>
              <div className="font-bold">{data.dailyMacros.protein}</div>
              <div className="text-xs">g</div>
            </div>
            <div className="bg-yellow-50 text-yellow-700 p-2 rounded">
              <div className="text-xs">Fat/ngày</div>
              <div className="font-bold">{data.dailyMacros.fat}</div>
              <div className="text-xs">g</div>
            </div>
            <div className="bg-green-50 text-green-700 p-2 rounded">
              <div className="text-xs">Fiber/ngày</div>
              <div className="font-bold">{data.dailyMacros.fiber}</div>
              <div className="text-xs">g</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Khối lượng/dinh dưỡng cần thiết cho thực đơn meal prep
          </p>
        </CardContent>
      </Card>

      {/* Weekly Plan */}
      <div className="space-y-4">
        {fullWeekPlan.map((dayPlan, dayIndex) => (
          <Card key={dayIndex}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                {dayPlan.day}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {dayPlan.meals.map((meal, mealIndex) => (
                  <div key={mealIndex} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span>{getMealIcon(meal.mealType)}</span>
                        <span className="font-medium text-sm">{meal.mealType}</span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewDetail(meal.name)}
                        className="h-6 w-6 p-0"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                    
                    <div className="w-full h-16 bg-slate-200 rounded-lg overflow-hidden mb-2">
                      <img 
                        src={meal.image} 
                        alt={meal.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <h4 className="font-medium text-sm mb-2">{meal.name}</h4>
                    
                    <div className="flex gap-1 flex-wrap">
                      <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 text-xs">
                        {meal.calories}
                      </Badge>
                      <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-xs">
                        {meal.macros.carbs}g
                      </Badge>
                      <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-100 text-xs">
                        {meal.macros.protein}g
                      </Badge>
                      <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 text-xs">
                        {meal.macros.fat}g
                      </Badge>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs">
                        {meal.macros.fiber}g
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
