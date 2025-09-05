import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gift } from "lucide-react";

interface VoucherGoalCardProps {
  className?: string;
}

export function VoucherGoalCard({ className }: VoucherGoalCardProps) {
  // Calculate voucher status from meal tracking data
  const calculateVoucherStatus = () => {
    const savedMealTracking = localStorage.getItem('mealTracking');
    const mealTracking = savedMealTracking ? JSON.parse(savedMealTracking) : [];
    
    const now = new Date();
    
    // Check completion for different periods
    const checkDayCompletion = (date: string): boolean => {
      const dayData = mealTracking.find((d: any) => d.date === date);
      if (!dayData) return false;
      
      const savedNutritionData = localStorage.getItem('nutritionData');
      if (savedNutritionData) {
        const nutritionData = JSON.parse(savedNutritionData);
        const requiredMeals = nutritionData.selectedMeals || ['breakfast', 'lunch', 'dinner'];
        return requiredMeals.every((meal: string) => dayData.meals[meal as keyof typeof dayData.meals]);
      }
      
      return dayData.completed;
    };

    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).filter(checkDayCompletion).length;

    const last60Days = Array.from({ length: 60 }, (_, i) => {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).filter(checkDayCompletion).length;

    const last90Days = Array.from({ length: 90 }, (_, i) => {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).filter(checkDayCompletion).length;

    if (last90Days >= 70) {
      return { type: '10%', daysCompleted: last90Days, requiredDays: 70, monthsInStreak: 3 };
    } else if (last60Days >= 50) {
      return { type: '7%', daysCompleted: last60Days, requiredDays: 50, monthsInStreak: 2 };
    } else if (last30Days >= 25) {
      return { type: '5%', daysCompleted: last30Days, requiredDays: 25, monthsInStreak: 1 };
    }

    return { type: null, daysCompleted: last30Days, requiredDays: 25, monthsInStreak: 1 };
  };

  const voucherStatus = calculateVoucherStatus();

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Gift className="h-5 w-5" />
          Mục tiêu nhận voucher
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {voucherStatus.daysCompleted}
            </div>
            <div className="text-sm text-blue-700">Ngày hoàn thành gần đây</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {Math.round((voucherStatus.daysCompleted / voucherStatus.requiredDays) * 100)}%
            </div>
            <div className="text-sm text-green-700">Tiến độ voucher tiếp theo</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {voucherStatus.requiredDays - voucherStatus.daysCompleted}
            </div>
            <div className="text-sm text-purple-700">Ngày còn lại để đạt voucher</div>
          </div>
        </div>
        
        {voucherStatus.type && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2">
              <Gift className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">
                Chúc mừng! Bạn đạt voucher {voucherStatus.type}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}