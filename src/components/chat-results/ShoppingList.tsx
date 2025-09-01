
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Printer } from "lucide-react";

interface ShoppingListProps {
  data: any;
  type: 'single' | 'daily' | 'weekly';
  onBack: () => void;
  onPrint: () => void;
}

export function ShoppingList({ data, type, onBack, onPrint }: ShoppingListProps) {
  const generateShoppingList = () => {
    const ingredients: { [key: string]: { amount: number; unit: string; category: string } } = {};

    if (type === 'single') {
      data.ingredients.forEach((item: any) => {
        const key = item.name;
        ingredients[key] = {
          amount: item.amount,
          unit: item.unit,
          category: getCategoryByName(item.name)
        };
      });
    } else if (type === 'daily') {
      data.meals.forEach((meal: any) => {
        meal.ingredients?.forEach((item: any) => {
          const key = item.name;
          if (ingredients[key]) {
            ingredients[key].amount += item.amount;
          } else {
            ingredients[key] = {
              amount: item.amount,
              unit: item.unit,
              category: getCategoryByName(item.name)
            };
          }
        });
      });
    } else if (type === 'weekly') {
      // For weekly meal prep, multiply daily amounts by 7
      const dailyIngredients = [
        { name: "Yến mạch", amount: 50, unit: "g" },
        { name: "Chuối", amount: 100, unit: "g" },
        { name: "Sữa tươi", amount: 200, unit: "ml" },
        { name: "Gạo", amount: 80, unit: "g" },
        { name: "Thịt gà", amount: 120, unit: "g" },
        { name: "Cá thu", amount: 150, unit: "g" },
        { name: "Rau xà lách", amount: 100, unit: "g" },
        { name: "Bông cải xanh", amount: 150, unit: "g" },
        { name: "Cà rốt", amount: 80, unit: "g" },
        { name: "Hành tây", amount: 60, unit: "g" }
      ];

      dailyIngredients.forEach(item => {
        ingredients[item.name] = {
          amount: item.amount * 7,
          unit: item.unit,
          category: getCategoryByName(item.name)
        };
      });
    }

    return ingredients;
  };

  const getCategoryByName = (name: string): string => {
    const meatFish = ['thịt gà', 'cá thu', 'thịt bò', 'tôm'];
    const vegetables = ['rau xà lách', 'bông cải xanh', 'cà rốt', 'hành tây', 'chuối'];
    const grains = ['yến mạch', 'gạo'];
    const dairy = ['sữa tươi', 'sữa chua'];

    const lowerName = name.toLowerCase();
    
    if (meatFish.some(item => lowerName.includes(item))) return 'Thịt & Hải sản';
    if (vegetables.some(item => lowerName.includes(item))) return 'Rau củ quả';
    if (grains.some(item => lowerName.includes(item))) return 'Ngũ cốc';
    if (dairy.some(item => lowerName.includes(item))) return 'Sữa & Trứng';
    
    return 'Khác';
  };

  const shoppingList = generateShoppingList();
  
  const categorizedList = Object.entries(shoppingList).reduce((acc, [name, details]) => {
    if (!acc[details.category]) {
      acc[details.category] = [];
    }
    acc[details.category].push({ name, ...details });
    return acc;
  }, {} as { [category: string]: Array<{ name: string; amount: number; unit: string; category: string }> });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Thịt & Hải sản': return 'bg-red-50 border-red-200';
      case 'Rau củ quả': return 'bg-green-50 border-green-200';
      case 'Ngũ cốc': return 'bg-yellow-50 border-yellow-200';
      case 'Sữa & Trứng': return 'bg-blue-50 border-blue-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case 'Thịt & Hải sản': return 'bg-red-100 text-red-700';
      case 'Rau củ quả': return 'bg-green-100 text-green-700';
      case 'Ngũ cốc': return 'bg-yellow-100 text-yellow-700';
      case 'Sữa & Trứng': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeTitle = () => {
    switch (type) {
      case 'single': return 'cho 1 món';
      case 'daily': return 'cho 1 ngày';
      case 'weekly': return 'Meal prep cho 1 tuần';
      default: return '';
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between print:hidden">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại danh sách món ăn
        </Button>
        
        <Button
          variant="outline"
          onClick={onPrint}
          className="flex items-center gap-2"
        >
          <Printer className="h-4 w-4" />
          In danh sách
        </Button>
      </div>

      {/* Shopping List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            🛒 Danh sách thực phẩm cần mua {getTypeTitle()}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Danh sách đã được tối ưu theo từng nhóm thực phẩm
          </p>
          <p className="text-sm text-muted-foreground">
            Khối lượng/dinh dưỡng cần thiết cho thực đơn
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(categorizedList).map(([category, items]) => (
            <Card key={category} className={`border-2 ${getCategoryColor(category)}`}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    🥗 {category}
                  </CardTitle>
                  <Badge className={`${getCategoryBadgeColor(category)} hover:${getCategoryBadgeColor(category)}`}>
                    {items.length} món
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-current rounded-full opacity-50"></div>
                        <span className="font-medium">{item.name}</span>
                      </div>
                      <Badge variant="outline" className="font-mono">
                        {item.amount >= 1000 && item.unit === 'g' 
                          ? `${(item.amount / 1000).toFixed(1)}kg`
                          : `${item.amount}${item.unit}`
                        }
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
