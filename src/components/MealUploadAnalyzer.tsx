import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Camera, Upload, X, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { addHistoryItem } from "./HistorySection";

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
}

export function MealUploadAnalyzer() {
  const { toast } = useToast();
  const [selectedMeal, setSelectedMeal] = useState<"breakfast" | "lunch" | "dinner" | "snack">("breakfast");
  const [dragActive, setDragActive] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<MealAnalysis | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mealTypes = [
    { id: "breakfast", label: "Bữa sáng", emoji: "🌅" },
    { id: "lunch", label: "Bữa trưa", emoji: "☀️" },
    { id: "dinner", label: "Bữa tối", emoji: "🌙" },
    { id: "snack", label: "Bữa phụ", emoji: "🍎" }
  ] as const;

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
      setUploadedImage(imageUrl);
      analyzeImage(imageUrl);
    };
    reader.readAsDataURL(file);
  };

  const analyzeImage = async (imageUrl: string) => {
    setIsAnalyzing(true);
    
    // Mock AI analysis - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockAnalysis: MealAnalysis = {
      image: imageUrl,
      nutrition: {
        calories: Math.floor(Math.random() * 400) + 200,
        carb: Math.floor(Math.random() * 50) + 20,
        fat: Math.floor(Math.random() * 20) + 5,
        protein: Math.floor(Math.random() * 30) + 10,
        fiber: Math.floor(Math.random() * 10) + 2,
      },
      aiComment: `Món ăn này có vẻ rất bổ dưỡng cho ${mealTypes.find(m => m.id === selectedMeal)?.label.toLowerCase()}. Hàm lượng protein phù hợp và calo cân bằng.`,
      mealName: "Món ăn được phân tích",
      caloriePercentage: Math.floor(Math.random() * 40) + 15
    };
    
    setAnalysis(mockAnalysis);
    setIsAnalyzing(false);
    
    // Track meal upload in history
    addHistoryItem({
      type: 'meal-upload',
      title: 'Upload ảnh món ăn',
      description: `Đã phân tích ảnh cho ${mealTypes.find(m => m.id === selectedMeal)?.label}: ${mockAnalysis.mealName}`,
      details: { 
        meal: selectedMeal, 
        dishName: mockAnalysis.mealName,
        calories: mockAnalysis.nutrition.calories
      }
    });
    
    toast({
      title: "Phân tích hoàn tất",
      description: "Thông tin dinh dưỡng đã được cập nhật",
    });
  };

  const clearUpload = () => {
    setUploadedImage(null);
    setAnalysis(null);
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

  return (
    <div className="space-y-6">
      {/* Meal Type Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Phân tích món ăn
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-2 mb-6">
            {mealTypes.map((meal) => (
              <Button
                key={meal.id}
                variant={selectedMeal === meal.id ? "default" : "outline"}
                onClick={() => setSelectedMeal(meal.id)}
                className="flex flex-col gap-1 h-auto py-3"
              >
                <span className="text-lg">{meal.emoji}</span>
                <span className="text-xs">{meal.label}</span>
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
            {!uploadedImage ? (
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
                  src={uploadedImage} 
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
      {analysis && (
        <Card>
          <CardHeader>
            <CardTitle>Kết quả phân tích</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Image */}
              <div>
                <img 
                  src={analysis.image} 
                  alt="Analyzed meal" 
                  className="w-full h-48 object-cover rounded-lg"
                />
                <h3 className="font-semibold mt-2">{analysis.mealName}</h3>
              </div>

              {/* Nutrition Info */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold" style={{ color: nutritionColors.calories }}>
                      {analysis.nutrition.calories}
                    </div>
                    <div className="text-sm text-muted-foreground">Calories</div>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <div className="text-lg font-semibold">
                      {analysis.caloriePercentage}%
                    </div>
                    <div className="text-sm text-muted-foreground">Calo/ngày</div>
                  </div>
                </div>

                {/* Macro Breakdown */}
                <div className="space-y-3">
                  {[
                    { name: "Carb", value: analysis.nutrition.carb, unit: "g", color: nutritionColors.carb },
                    { name: "Protein", value: analysis.nutrition.protein, unit: "g", color: nutritionColors.protein },
                    { name: "Fat", value: analysis.nutrition.fat, unit: "g", color: nutritionColors.fat },
                    { name: "Fiber", value: analysis.nutrition.fiber, unit: "g", color: nutritionColors.fiber },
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
                    <span>{analysis.caloriePercentage}%</span>
                  </div>
                  <Progress 
                    value={analysis.caloriePercentage} 
                    className="h-2"
                  />
                </div>

                {/* AI Comment */}
                <div className="p-3 bg-primary/5 rounded-lg border-l-4 border-primary">
                  <p className="text-sm text-foreground">
                    💡 {analysis.aiComment}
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