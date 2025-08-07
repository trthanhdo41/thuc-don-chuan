import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { Activity, Flame, Target, Heart, Utensils, Plus } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface NutritionData {
  bmr: number;
  bodyFat: number;
  bmi: number;
  tdee: number;
  bodyStatus: string;
  meals: {
    name: string;
    calories: number;
    percentage: number;
  }[];
  totalCalories: number;
  goal: string;
  activityLevel: string;
}

interface PersonalizedNutritionCardProps {
  nutritionData: NutritionData | null;
  onCreateNutrition: () => void;
}

export function PersonalizedNutritionCard({ nutritionData, onCreateNutrition }: PersonalizedNutritionCardProps) {
  if (!nutritionData) {
    return (
      <Card 
        className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 border-2 border-dashed hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-200/50 transition-all duration-300 cursor-pointer group"
        onClick={onCreateNutrition}
      >
        <CardContent className="p-8 flex items-center justify-center min-h-[200px]">
          <div className="text-center space-y-4">
            <div className="relative">
              <Utensils className="h-16 w-16 text-emerald-400 mx-auto group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute -top-2 -right-2 bg-emerald-500 text-white rounded-full p-1 group-hover:scale-110 transition-transform duration-300">
                <Plus className="h-4 w-4" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-emerald-700 group-hover:text-emerald-800 transition-colors">
              Thông tin dinh dưỡng cá nhân
            </h3>
            <p className="text-emerald-600 group-hover:text-emerald-700 transition-colors">
              Nhấp vào đây để tạo kế hoạch dinh dưỡng cá nhân hóa
            </p>
            <div className="mt-4 px-4 py-2 bg-emerald-100 group-hover:bg-emerald-200 rounded-lg transition-colors inline-block">
              <span className="text-emerald-700 font-medium text-sm">+ Tạo ngay</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getBodyStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'thiếu cân': return 'text-blue-600';
      case 'bình thường': return 'text-green-600';
      case 'thừa cân': return 'text-orange-600';
      case 'béo phì': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getBodyStatusBadgeVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status.toLowerCase()) {
      case 'thiếu cân': return 'secondary';
      case 'bình thường': return 'default';
      case 'thừa cân': return 'outline';
      case 'béo phì': return 'destructive';
      default: return 'secondary';
    }
  };

  const pieData = nutritionData.meals.map((meal, index) => ({
    name: meal.name,
    value: meal.percentage,
    calories: meal.calories,
    fill: `hsl(${160 + index * 40}, 70%, ${50 + index * 10}%)`
  }));

  return (
    <div className="space-y-3 h-full">
      {/* Metrics Cards */}
      <div className="grid grid-cols-3 lg:grid-cols-5 gap-2">
        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200 hover:shadow-md hover:shadow-emerald-200/40 transition-all duration-300">
          <CardContent className="p-3">
            <div className="flex items-center gap-1 mb-1">
              <Activity className="h-3 w-3 text-emerald-600" />
              <span className="text-xs font-medium text-emerald-700">TDEE</span>
            </div>
            <div>
              <p className="text-base font-bold text-emerald-800">{nutritionData.tdee}</p>
              <p className="text-xs text-emerald-600">cal/day</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200 hover:shadow-md hover:shadow-teal-200/40 transition-all duration-300">
          <CardContent className="p-3">
            <div className="flex items-center gap-1 mb-1">
              <Target className="h-3 w-3 text-teal-600" />
              <span className="text-xs font-medium text-teal-700">Body Fat</span>
            </div>
            <div>
              <p className="text-base font-bold text-teal-800">{nutritionData.bodyFat}%</p>
              <p className="text-xs text-teal-600">Estimated</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-md hover:shadow-blue-200/40 transition-all duration-300">
          <CardContent className="p-3">
            <div className="flex items-center gap-1 mb-1">
              <Flame className="h-3 w-3 text-blue-600" />
              <span className="text-xs font-medium text-blue-700">BMI</span>
            </div>
            <div>
              <p className="text-base font-bold text-blue-800">{nutritionData.bmi}</p>
              <p className="text-xs text-blue-600">kg/m²</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:shadow-md hover:shadow-orange-200/40 transition-all duration-300">
          <CardContent className="p-3">
            <div className="flex items-center gap-1 mb-1">
              <Target className="h-3 w-3 text-orange-600" />
              <span className="text-xs font-medium text-orange-700">Target Calories</span>
            </div>
            <div>
              <p className="text-base font-bold text-orange-800">{nutritionData.totalCalories}</p>
              <p className="text-xs text-orange-600">cal/day</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200 hover:shadow-md hover:shadow-emerald-200/40 transition-all duration-300">
          <CardContent className="p-3">
            <div className="flex items-center gap-1 mb-1">
              <Heart className="h-3 w-3 text-emerald-600" />
              <span className="text-xs font-medium text-emerald-700">Body Status</span>
            </div>
            <div>
              <Badge 
                variant={getBodyStatusBadgeVariant(nutritionData.bodyStatus)}
                className="text-xs"
              >
                {nutritionData.bodyStatus}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Last Row - Calorie Distribution and Plan Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Calorie Distribution */}
        <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 hover:shadow-lg hover:shadow-emerald-200/50 transition-all duration-300">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-emerald-800 flex items-center gap-2">
              <Utensils className="h-4 w-4" />
              Phân bổ Calorie ({nutritionData.meals.length} bữa ăn)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-3">
            <div className="flex items-center justify-center">
              <div className="w-full h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={30}
                      outerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                      labelLine={false}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-white p-2 border border-emerald-200 rounded shadow-lg">
                              <p className="text-sm font-medium text-emerald-800">{data.name}</p>
                              <p className="text-xs text-emerald-600">{data.value}% ({data.calories} cal)</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="border-t border-emerald-200 pt-2 mt-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-emerald-800">Tổng Calorie hàng ngày</span>
                <span className="text-xs font-bold text-emerald-800">{nutritionData.totalCalories} cal</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personalized Plan Summary */}
        <Card className="bg-gradient-to-br from-teal-50 to-emerald-50 border-teal-200 hover:shadow-lg hover:shadow-teal-200/50 transition-all duration-300">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-teal-800">
              📋 Tóm tắt Kế hoạch Cá nhân
            </CardTitle>
          </CardHeader>
          <CardContent className="p-3">
            <div className="grid grid-cols-1 gap-3">
              <div>
                <p className="text-xs text-teal-600 mb-1">Mục tiêu:</p>
                <p className="text-sm font-semibold text-teal-800">{nutritionData.goal}</p>
              </div>
              <div>
                <p className="text-xs text-teal-600 mb-1">Calorie hàng ngày:</p>
                <p className="text-sm font-semibold text-teal-800">{nutritionData.totalCalories} cal</p>
              </div>
              <div>
                <p className="text-xs text-teal-600 mb-1">Số bữa ăn:</p>
                <p className="text-sm font-semibold text-teal-800">{nutritionData.meals.length} bữa/ngày</p>
              </div>
              <div>
                <p className="text-xs text-teal-600 mb-1">Mức độ hoạt động:</p>
                <p className="text-sm font-semibold text-teal-800">{nutritionData.activityLevel}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}