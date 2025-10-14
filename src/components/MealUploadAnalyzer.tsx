import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Camera, Upload, X, Clock, AlertCircle, CalendarIcon, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { addHistoryItem } from "./HistorySection";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface NutritionData {
  calories: number;
  carb: number;
  fat: number;
  protein: number;
  fiber: number;
}

interface MealAnalysis {
  image: string;
  nutrition: NutritionData;
  aiComment: string;
  mealName: string;
  caloriePercentage: number;
  targetCalories: number;
  calorieComparison: "under" | "over" | "perfect";
}

interface SavedNutritionData {
  bmr: number;
  bodyFat: number;
  bmi: number;
  tdee: number;
  bodyStatus: string;
  meals: Array<{
    name: string;
    calories: number;
    percentage: number;
  }>;
  totalCalories: number;
  goal: string;
  activityLevel: string;
  mealsPerDay: number;
  createdAt: string;
}

export function MealUploadAnalyzer() {
  const { toast } = useToast();
  const [nutritionData, setNutritionData] = useState<SavedNutritionData | null>(null);
  const [availableMeals, setAvailableMeals] = useState<Array<{id: string, label: string, emoji: string, calories: number}>>([]);
  const [selectedMeal, setSelectedMeal] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [dragActive, setDragActive] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyses, setAnalyses] = useState<Record<string, MealAnalysis>>({});
  const [completedMeals, setCompletedMeals] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load nutrition data and meal tracking on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('nutritionData');
    if (savedData) {
      const data: SavedNutritionData = JSON.parse(savedData);
      setNutritionData(data);
      
      // Create meal types based on user's meal plan
      const mealEmojis: { [key: string]: string } = {
        "Morning": "🌅",
        "Morning Snack": "🥨", 
        "Noon": "☀️",
        "Snack": "🍎",
        "Evening": "🌙"
      };
      
      const meals = data.meals.map(meal => ({
        id: meal.name.toLowerCase().replace(/\s+/g, '-'),
        label: meal.name,
        emoji: mealEmojis[meal.name] || "🍽️",
        calories: meal.calories
      }));
      
      setAvailableMeals(meals);
      setSelectedMeal(meals[0]?.id || "");
    }
  }, []);

  // Load completed meals for selected date
  useEffect(() => {
    const dateStr = selectedDate.toISOString().split('T')[0];
    const mealTrackingKey = 'mealTracking';
    const savedTracking = localStorage.getItem(mealTrackingKey);
    if (savedTracking) {
      const currentTracking = JSON.parse(savedTracking);
      const dayData = currentTracking.find((day: any) => day.date === dateStr);
      if (dayData) {
        setCompletedMeals(dayData.meals || {});
      } else {
        setCompletedMeals({});
      }
    }
  }, [selectedDate]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.match(/^image\/(jpeg|jpg|png|webp)$/)) {
      toast({
        title: "Định dạng không hỗ trợ",
        description: "Vui lòng chọn file JPG, PNG hoặc WebP",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File quá lớn",
        description: "Vui lòng chọn file nhỏ hơn 10MB",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string;
      setUploadedImages(prev => ({ ...prev, [selectedMeal]: imageUrl }));
      analyzeImage(imageUrl);
    };
    reader.readAsDataURL(file);
  };

  const analyzeImage = async (imageUrl: string) => {
    setIsAnalyzing(true);
    
    // Get target calories for selected meal
    const selectedMealData = availableMeals.find(m => m.id === selectedMeal);
    const targetCalories = selectedMealData?.calories || 0;
    
    // Mock AI analysis - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const analyzedCalories = Math.floor(Math.random() * 400) + 200;
    
    // Calculate calorie comparison
    let calorieComparison: "under" | "over" | "perfect" = "perfect";
    const calorieRatio = analyzedCalories / targetCalories;
    if (calorieRatio < 0.8) calorieComparison = "under";
    else if (calorieRatio > 1.2) calorieComparison = "over";
    
    // Calculate percentage of daily calories
    const dailyCaloriePercentage = nutritionData ? Math.round((analyzedCalories / nutritionData.totalCalories) * 100) : 0;
    
    const mockAnalysis: MealAnalysis = {
      image: imageUrl,
      nutrition: {
        calories: analyzedCalories,
        carb: Math.floor(Math.random() * 50) + 20,
        fat: Math.floor(Math.random() * 20) + 5,
        protein: Math.floor(Math.random() * 30) + 10,
        fiber: Math.floor(Math.random() * 10) + 2,
      },
      aiComment: generateAIComment(analyzedCalories, targetCalories, calorieComparison, selectedMealData?.label || ""),
      mealName: "Món ăn được phân tích",
      caloriePercentage: dailyCaloriePercentage,
      targetCalories,
      calorieComparison
    };
    
    setAnalyses(prev => ({ ...prev, [selectedMeal]: mockAnalysis }));
    setIsAnalyzing(false);
    
    // Update completed meals state
    setCompletedMeals(prev => ({ ...prev, [selectedMeal]: true }));
    
    // Save meal tracking data
    const mealTrackingKey = 'mealTracking';
    const savedTracking = localStorage.getItem(mealTrackingKey);
    const currentTracking = savedTracking ? JSON.parse(savedTracking) : [];
    
    const dateStr = selectedDate.toISOString().split('T')[0];
    const existingDayIndex = currentTracking.findIndex((day: any) => day.date === dateStr);
    
    if (existingDayIndex >= 0) {
      // Update existing day
      currentTracking[existingDayIndex].meals[selectedMeal] = true;
      
      // Check if all required meals are completed for this day
      const savedNutritionData = localStorage.getItem('nutritionData');
      if (savedNutritionData) {
        const nutritionData = JSON.parse(savedNutritionData);
        const requiredMeals = nutritionData.selectedMeals || ['breakfast', 'lunch', 'dinner'];
        const dayData = currentTracking[existingDayIndex];
        const isCompleted = requiredMeals.every((meal: string) => dayData.meals[meal]);
        currentTracking[existingDayIndex].completed = isCompleted;
      }
    } else {
      // Create new day
      const newDay = {
        date: dateStr,
        meals: { [selectedMeal]: true },
        completed: false
      };
      currentTracking.push(newDay);
    }
    
    localStorage.setItem(mealTrackingKey, JSON.stringify(currentTracking));

    // Track meal upload in history
    addHistoryItem({
      type: 'meal-upload',
      title: 'Upload ảnh món ăn',
      description: `Đã phân tích ảnh cho ${selectedMealData?.label}: ${mockAnalysis.mealName} (${analyzedCalories}/${targetCalories} cal) - ${format(selectedDate, "dd/MM/yyyy")}`,
      details: { 
        meal: selectedMeal, 
        dishName: mockAnalysis.mealName,
        calories: mockAnalysis.nutrition.calories,
        targetCalories: targetCalories,
        comparison: calorieComparison,
        date: dateStr
      }
    });
    
    toast({
      title: "Phân tích hoàn tất",
      description: `${analyzedCalories} calo (${calorieComparison === "perfect" ? "Phù hợp" : calorieComparison === "over" ? "Vượt" : "Thiếu"} so với mục tiêu ${targetCalories} calo)`,
      variant: calorieComparison === "over" ? "destructive" : "default"
    });
  };

  const generateAIComment = (analyzedCalories: number, targetCalories: number, comparison: string, mealName: string): string => {
    const comments = {
      perfect: `Tuyệt vời! Món ${mealName.toLowerCase()} này có ${analyzedCalories} calo, phù hợp với mục tiêu ${targetCalories} calo của bạn. Hàm lượng dinh dưỡng cân bằng.`,
      over: `Món ${mealName.toLowerCase()} này có ${analyzedCalories} calo, vượt quá mục tiêu ${targetCalories} calo. Bạn có thể giảm khẩu phần hoặc chọn thực phẩm ít calo hơn.`,
      under: `Món ${mealName.toLowerCase()} này có ${analyzedCalories} calo, thấp hơn mục tiêu ${targetCalories} calo. Bạn có thể bổ sung thêm thực phẩm để đạt đủ năng lượng cần thiết.`
    };
    return comments[comparison as keyof typeof comments] || comments.perfect;
  };

  const clearUpload = () => {
    setUploadedImages(prev => {
      const newImages = { ...prev };
      delete newImages[selectedMeal];
      return newImages;
    });
    setAnalyses(prev => {
      const newAnalyses = { ...prev };
      delete newAnalyses[selectedMeal];
      return newAnalyses;
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const nutritionColors = {
    calories: "hsl(var(--destructive))",
    carb: "hsl(45, 93%, 58%)", // Yellow
    fat: "hsl(25, 95%, 53%)", // Orange  
    protein: "hsl(142, 76%, 36%)", // Green
    fiber: "hsl(210, 100%, 70%)" // Light blue
  };

  // Show message if no nutrition data is available
  if (!nutritionData) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <AlertCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">Chưa có thông số dinh dưỡng</h3>
          <p className="text-muted-foreground mb-4">
            Bạn cần hoàn thành thiết lập thông số cơ thể ở tab "Chức năng dinh dưỡng" trước khi sử dụng tính năng này.
          </p>
          <Button onClick={() => window.location.reload()}>
            Quay lại Dashboard
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Nutrition Summary */}
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-primary">Thông số dinh dưỡng của bạn</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Tổng calo/ngày:</span>
              <div className="font-bold text-primary">{nutritionData.totalCalories} cal</div>
            </div>
            <div>
              <span className="text-muted-foreground">Mục tiêu:</span>
              <div className="font-medium capitalize">{nutritionData.goal === 'maintain' ? 'Duy trì' : nutritionData.goal === 'lose' ? 'Giảm cân' : 'Tăng cân'}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Meal Type Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Phân tích món ăn
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-4 w-4 ml-1 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs">Credits tiêu hao mặc định cho 1 ngày là 0,5 credits sẽ được chia đều cho từng bữa. Bạn hầu như có thể bỏ qua chức năng này</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Date Selection */}
          <div className="mb-6">
            <label className="text-sm font-medium mb-2 block">Chọn ngày cập nhật</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !selectedDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? format(selectedDate, "dd/MM/yyyy") : "Chọn ngày"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mb-6">
            {availableMeals.map((meal) => (
              <Button
                key={meal.id}
                variant={selectedMeal === meal.id ? "default" : "outline"}
                onClick={() => setSelectedMeal(meal.id)}
                className={cn(
                  "flex flex-col gap-1 h-auto py-3 relative",
                  completedMeals[meal.id] && "bg-green-50 border-green-200"
                )}
              >
                {completedMeals[meal.id] && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
                <span className="text-lg">{meal.emoji}</span>
                <span className="text-xs font-medium">{meal.label}</span>
                <span className="text-xs text-muted-foreground">{meal.calories} cal</span>
              </Button>
            ))}
          </div>

          {/* Upload Area */}
          <div
            className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive 
                ? "border-primary bg-primary/5" 
                : "border-muted-foreground/25 bg-muted/5 hover:bg-muted/10"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {!uploadedImages[selectedMeal] ? (
              <>
                <Camera className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-2">
                  Kéo & thả ảnh món ăn vào đây
                </p>
                <p className="text-sm text-muted-foreground mb-4">hoặc</p>
                <Button onClick={() => fileInputRef.current?.click()}>
                  <Upload className="h-4 w-4 mr-2" />
                  Chọn file
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  Hỗ trợ JPG, PNG, WebP (tối đa 10MB)
                </p>
              </>
            ) : (
              <div className="relative">
                <img 
                  src={uploadedImages[selectedMeal]} 
                  alt="Uploaded meal" 
                  className="max-h-40 mx-auto rounded-lg"
                />
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute -top-2 -right-2"
                  onClick={clearUpload}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              onChange={handleFileInput}
              className="hidden"
            />
          </div>
        </CardContent>
      </Card>

      {/* Analysis Loading */}
      {isAnalyzing && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 animate-spin" />
              <span>Đang phân tích món ăn...</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analysis Results */}
      {analyses[selectedMeal] && (
        <Card>
          <CardHeader>
            <CardTitle>Kết quả phân tích</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Image */}
              <div>
                <img 
                  src={analyses[selectedMeal].image} 
                  alt="Analyzed meal" 
                  className="w-full h-48 object-cover rounded-lg"
                />
                <h3 className="font-semibold mt-2">{analyses[selectedMeal].mealName}</h3>
              </div>

              {/* Nutrition Info */}
              <div className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                   <div className="text-center p-3 bg-muted/30 rounded-lg">
                     <div className="text-2xl font-bold" style={{ color: nutritionColors.calories }}>
                       {analyses[selectedMeal].nutrition.calories}
                     </div>
                     <div className="text-sm text-muted-foreground">Phân tích</div>
                   </div>
                   <div className="text-center p-3 bg-muted/30 rounded-lg">
                     <div className="text-lg font-semibold">
                       {analyses[selectedMeal].targetCalories}
                     </div>
                     <div className="text-sm text-muted-foreground">Mục tiêu</div>
                   </div>
                 </div>

                 {/* Calorie Comparison */}
                 <div className={`p-3 rounded-lg text-center ${
                   analyses[selectedMeal].calorieComparison === "perfect" ? "bg-green-50 border border-green-200" :
                   analyses[selectedMeal].calorieComparison === "over" ? "bg-red-50 border border-red-200" :
                   "bg-yellow-50 border border-yellow-200"
                 }`}>
                   <div className={`text-lg font-bold ${
                     analyses[selectedMeal].calorieComparison === "perfect" ? "text-green-600" :
                     analyses[selectedMeal].calorieComparison === "over" ? "text-red-600" :
                     "text-yellow-600"
                   }`}>
                     {analyses[selectedMeal].calorieComparison === "perfect" && "✅ Phù hợp"}
                     {analyses[selectedMeal].calorieComparison === "over" && "⚠️ Vượt mục tiêu"}
                     {analyses[selectedMeal].calorieComparison === "under" && "⬇️ Dưới mục tiêu"}
                   </div>
                   <div className="text-sm text-muted-foreground mt-1">
                     {analyses[selectedMeal].caloriePercentage}% tổng calo trong ngày
                   </div>
                 </div>

                {/* Macro Breakdown */}
                <div className="space-y-3">
                  {[
                    { name: "Carb", value: analyses[selectedMeal].nutrition.carb, unit: "g", color: nutritionColors.carb },
                    { name: "Protein", value: analyses[selectedMeal].nutrition.protein, unit: "g", color: nutritionColors.protein },
                    { name: "Fat", value: analyses[selectedMeal].nutrition.fat, unit: "g", color: nutritionColors.fat },
                    { name: "Fiber", value: analyses[selectedMeal].nutrition.fiber, unit: "g", color: nutritionColors.fiber },
                  ].map((macro) => (
                    <div key={macro.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: macro.color }}
                        />
                        <span className="text-sm font-medium">{macro.name}</span>
                      </div>
                      <Badge variant="outline">
                        {macro.value}{macro.unit}
                      </Badge>
                    </div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Calo đã tiêu thụ</span>
                    <span>{analyses[selectedMeal].caloriePercentage}%</span>
                  </div>
                  <Progress 
                    value={analyses[selectedMeal].caloriePercentage} 
                    className="h-2"
                  />
                </div>

                {/* AI Comment */}
                <div className="p-3 bg-primary/5 rounded-lg border-l-4 border-primary">
                  <p className="text-sm text-foreground">
                    💡 {analyses[selectedMeal].aiComment}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}