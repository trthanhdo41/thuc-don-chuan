import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Flame, Target, Heart, Utensils, Plus, Send } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend as RechartsLegend } from "recharts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { VoucherGoalCard } from "./VoucherGoalCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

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
  onPromptSubmit?: (prompt: string) => void;
}

export function PersonalizedNutritionCard({ nutritionData, onCreateNutrition, onPromptSubmit }: PersonalizedNutritionCardProps) {
  const [macroData, setMacroData] = useState({ carb: 40, protein: 30, fat: 30 });
  const [prompt, setPrompt] = useState("");
  const [bodyHistory] = useState([
    { month: 'Jan', weight: 200, bodyFat: 250 },
    { month: 'Feb', weight: 250, bodyFat: 200 },
    { month: 'Mar', weight: 200, bodyFat: 250 },
    { month: 'Apr', weight: 400, bodyFat: 350 },
    { month: 'May', weight: 350, bodyFat: 400 },
    { month: 'Jun', weight: 300, bodyFat: 300 },
    { month: 'Jul', weight: 450, bodyFat: 400 },
    { month: 'Aug', weight: 400, bodyFat: 350 },
  ]);

  const [distributionMembers] = useState([
    { name: 'Member 1', token: 'ABC123', remaining: 10, expiry: '2024-12-31' },
    { name: 'Member 2', token: 'DEF456', remaining: 5, expiry: '2024-11-15' },
  ]);

  // Load macro data from localStorage
  useEffect(() => {
    const savedMacros = localStorage.getItem('macroData');
    if (savedMacros) {
      setMacroData(JSON.parse(savedMacros));
    }
  }, []);

  const handlePromptSubmit = () => {
    if (prompt.trim() && onPromptSubmit) {
      onPromptSubmit(prompt);
      setPrompt("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handlePromptSubmit();
    }
  };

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

  // Prepare calorie distribution data
  const calorieData = nutritionData.meals.map((meal, index) => ({
    name: meal.name,
    value: meal.percentage,
    calories: meal.calories,
    fill: ['hsl(160, 70%, 50%)', 'hsl(180, 70%, 60%)', 'hsl(270, 70%, 50%)'][index] || 'hsl(200, 70%, 50%)'
  }));

  // Prepare macro distribution data
  const macroDataChart = [
    { name: 'Protein', value: macroData.protein, fill: 'hsl(160, 70%, 50%)' },
    { name: 'Carbs', value: macroData.carb, fill: 'hsl(200, 70%, 60%)' },
    { name: 'Fat', value: macroData.fat, fill: 'hsl(330, 70%, 60%)' }
  ];

  return (
    <div className="space-y-4">
      {/* Prompt Input Box */}
      <Card className="shadow-lg border-2 border-primary/20">
        <CardContent className="p-4">
          <div className="flex gap-2">
            <Input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Nhập yêu cầu thực đơn của bạn (ví dụ: Thực đơn 2000 calo cho người tập gym, không gluten)..."
              className="flex-1 h-12 text-base"
            />
            <Button 
              onClick={handlePromptSubmit}
              className="h-12 px-6"
              disabled={!prompt.trim()}
            >
              <Send className="h-4 w-4 mr-2" />
              Gửi lệnh
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Top Row - Body Status, Calorie Distribution, Macro Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Body Status Card */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Tình trạng Body</CardTitle>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Tổng Calorie hàng ngày</p>
                <p className="text-lg font-bold text-primary">{nutritionData.totalCalories} cal</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <span className="text-sm font-medium">{nutritionData.bodyStatus}</span>
            </div>
            
            <div>
              <p className="text-sm font-medium mb-2">Mức vận động</p>
              <p className="text-sm text-muted-foreground">{nutritionData.activityLevel}</p>
            </div>

            {/* Metric Cards Grid */}
            <div className="grid grid-cols-2 gap-2">
              <Card className="bg-gradient-to-br from-orange-400 to-orange-500 text-white border-0">
                <CardContent className="p-3">
                  <p className="text-xs font-medium mb-1">TDEE</p>
                  <p className="text-xl font-bold">{nutritionData.tdee}</p>
                  <p className="text-xs opacity-90">cal</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-400 to-pink-400 text-white border-0">
                <CardContent className="p-3">
                  <p className="text-xs font-medium mb-1">Body Fat</p>
                  <p className="text-xl font-bold">{nutritionData.bodyFat}</p>
                  <p className="text-xs opacity-90">%</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-400 to-green-500 text-white border-0">
                <CardContent className="p-3">
                  <p className="text-xs font-medium mb-1">BMI</p>
                  <p className="text-xl font-bold">{nutritionData.bmi}</p>
                  <p className="text-xs opacity-90">kg/m²</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-400 to-blue-500 text-white border-0">
                <CardContent className="p-3">
                  <p className="text-xs font-medium mb-1">Calo Mục Tiêu</p>
                  <p className="text-xl font-bold">{nutritionData.totalCalories}</p>
                  <p className="text-xs opacity-90">cal</p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Calorie Distribution Card */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Phân bổ Calorie (3 bữa ăn)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={calorieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {calorieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {calorieData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }}></div>
                    <span>{item.name}</span>
                  </div>
                  <span className="font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Macro Distribution Card */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Phân bổ Macro</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={macroDataChart}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {macroDataChart.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {macroDataChart.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }}></div>
                    <span>{item.name}</span>
                  </div>
                  <span className="font-semibold">{item.value.toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row - Body History and Member Management */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Body History / Reward Progress Card */}
        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Cân nặng / Tỷ lệ mỡ</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="history">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="history">Lịch sử cơ thể</TabsTrigger>
                <TabsTrigger value="rewards">Tiến độ nhận thưởng</TabsTrigger>
              </TabsList>

              <TabsContent value="history" className="mt-0">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={bodyHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="month" 
                        stroke="hsl(var(--foreground))"
                        tick={{ fill: 'hsl(var(--foreground))' }}
                      />
                      <YAxis 
                        stroke="hsl(var(--foreground))"
                        tick={{ fill: 'hsl(var(--foreground))' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--background))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <RechartsLegend />
                      <Line 
                        type="monotone" 
                        dataKey="weight" 
                        stroke="hsl(200, 70%, 50%)" 
                        strokeWidth={2}
                        name="Cân nặng"
                        dot={{ fill: 'hsl(200, 70%, 50%)' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="bodyFat" 
                        stroke="hsl(160, 70%, 50%)" 
                        strokeWidth={2}
                        name="Tỷ lệ mỡ"
                        dot={{ fill: 'hsl(160, 70%, 50%)' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </TabsContent>

              <TabsContent value="rewards" className="mt-0">
                <VoucherGoalCard />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Member Management Card */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Quản lý thành viên</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Tên</TableHead>
                  <TableHead className="text-xs">Token phân bố</TableHead>
                  <TableHead className="text-xs">Token còn lại</TableHead>
                  <TableHead className="text-xs">Ngày hết hạn</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {distributionMembers.map((member, index) => (
                  <TableRow key={index}>
                    <TableCell className="text-xs font-medium">{member.name}</TableCell>
                    <TableCell className="text-xs">{member.token}</TableCell>
                    <TableCell className="text-xs">{member.remaining}</TableCell>
                    <TableCell className="text-xs">{member.expiry}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}