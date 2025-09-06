import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gift } from "lucide-react";
interface VoucherGoalCardProps {
  className?: string;
}
export function VoucherGoalCard({
  className
}: VoucherGoalCardProps) {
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
    const last30Days = Array.from({
      length: 30
    }, (_, i) => {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).filter(checkDayCompletion).length;
    const last60Days = Array.from({
      length: 60
    }, (_, i) => {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).filter(checkDayCompletion).length;
    const last90Days = Array.from({
      length: 90
    }, (_, i) => {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).filter(checkDayCompletion).length;
    if (last90Days >= 70) {
      return {
        type: '10%',
        daysCompleted: last90Days,
        requiredDays: 70,
        monthsInStreak: 3
      };
    } else if (last60Days >= 50) {
      return {
        type: '7%',
        daysCompleted: last60Days,
        requiredDays: 50,
        monthsInStreak: 2
      };
    } else if (last30Days >= 25) {
      return {
        type: '5%',
        daysCompleted: last30Days,
        requiredDays: 25,
        monthsInStreak: 1
      };
    }
    return {
      type: null,
      daysCompleted: last30Days,
      requiredDays: 25,
      monthsInStreak: 1
    };
  };
  const voucherStatus = calculateVoucherStatus();
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Gift className="h-5 w-5 text-primary" />
          Mục tiêu nhận voucher
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {voucherStatus.type ? (
          <div className="text-center space-y-2">
            <Badge variant="default" className="text-lg px-4 py-2">
              Voucher {voucherStatus.type}
            </Badge>
            <p className="text-sm text-muted-foreground">
              Đã hoàn thành {voucherStatus.daysCompleted}/{voucherStatus.requiredDays} ngày trong {voucherStatus.monthsInStreak} tháng qua
            </p>
          </div>
        ) : (
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Hoàn thành {voucherStatus.daysCompleted}/{voucherStatus.requiredDays} ngày để nhận voucher 5%
            </p>
            <div className="w-full bg-secondary rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300" 
                style={{ width: `${(voucherStatus.daysCompleted / voucherStatus.requiredDays) * 100}%` }}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}