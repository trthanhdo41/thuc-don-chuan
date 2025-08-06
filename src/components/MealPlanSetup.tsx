import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { FormData, Metrics } from "./HealthDashboard";
import { Utensils, Clock, CheckCircle } from "lucide-react";

interface MealPlanSetupProps {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
  metrics: Metrics;
  onPrev: () => void;
}

const mealDistributions: { [key: number]: { [key: string]: number } } = {
  2: { "Morning": 60, "Evening": 40 },
  3: { "Morning": 35, "Noon": 35, "Evening": 30 },
  4: { "Morning": 35, "Noon": 28, "Snack": 9, "Evening": 28 },
  5: { "Morning Snack": 7, "Morning": 30, "Noon": 30, "Snack": 7, "Evening": 26 },
};

export function MealPlanSetup({ formData, updateFormData, metrics, onPrev }: MealPlanSetupProps) {
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState(false);

  const distribution = mealDistributions[formData.mealsPerDay];
  
  const handleCreateAssistant = async () => {
    // Validate required fields
    const requiredFields = [
      formData.age > 0,
      formData.weight > 0,
      formData.height > 0,
      formData.neck > 0,
      formData.waist > 0,
      formData.gender === "female" ? formData.hip > 0 : true,
      formData.activityLevel,
      formData.healthConditions.length > 0,
      metrics.targetCalories > 0
    ];

    if (!requiredFields.every(Boolean)) {
      toast({
        title: "Incomplete Information",
        description: "Please complete all required fields before creating your assistant.",
        variant: "destructive",
      });
      return;
    }

    setIsCreating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Calculate BMI
    const bmi = formData.weight / Math.pow(formData.height / 100, 2);
    
    // Create meal data with calorie distribution
    const meals = Object.entries(distribution).map(([meal, percentage]) => ({
      name: meal,
      calories: getMealCalories(percentage),
      percentage
    }));

    // Prepare nutrition data to save
    const nutritionData = {
      bmr: Math.round(metrics.bmr),
      bodyFat: Math.round(metrics.bodyFat * 10) / 10,
      bmi: Math.round(bmi * 10) / 10,
      tdee: Math.round(metrics.tdee),
      bodyStatus: metrics.bodyStatus,
      meals,
      totalCalories: Math.round(metrics.targetCalories),
      goal: formData.goal,
      activityLevel: formData.activityLevel,
      mealsPerDay: formData.mealsPerDay,
      createdAt: new Date().toISOString()
    };

    // Save to localStorage
    localStorage.setItem('nutritionData', JSON.stringify(nutritionData));
    
    toast({
      title: "Success! 🎉",
      description: "Your personalized nutrition assistant has been created!",
    });
    
    setIsCreating(false);
    
    // Navigate back to home after a short delay
    setTimeout(() => {
      window.location.reload(); // Refresh to show updated nutrition data
    }, 1500);
  };

  const getMealCalories = (percentage: number) => {
    return Math.round((metrics.targetCalories * percentage) / 100);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">Customize Your Meal Plan</h3>
        <p className="text-muted-foreground">
          Set up how you want to distribute your daily calories
        </p>
      </div>

      {/* Meals Per Day Selection */}
      <div className="space-y-4">
        <Label className="text-base font-medium flex items-center gap-2">
          <Utensils className="h-4 w-4 text-primary" />
          Number of Meals Per Day
        </Label>
        
        <div className="space-y-4">
          <div className="px-4">
            <Slider
              value={[formData.mealsPerDay]}
              onValueChange={(value) => updateFormData({ mealsPerDay: value[0] })}
              min={2}
              max={5}
              step={1}
              className="w-full"
            />
          </div>
          
          <div className="flex justify-between text-sm text-muted-foreground px-4">
            <span>2 meals</span>
            <span className="text-lg font-semibold text-primary">{formData.mealsPerDay} meals</span>
            <span>5 meals</span>
          </div>
        </div>
      </div>

      {/* Meal Distribution */}
      <Card className="bg-gradient-card border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Calorie Distribution
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(distribution).map(([meal, percentage]) => (
            <div key={meal} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">{meal}</span>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{percentage}%</Badge>
                  <span className="text-sm text-muted-foreground">
                    ({getMealCalories(percentage)} cal)
                  </span>
                </div>
              </div>
              <Progress value={percentage} className="h-2" />
            </div>
          ))}
          
          <div className="pt-4 border-t">
            <div className="flex justify-between items-center font-semibold">
              <span>Total Daily Calories</span>
              <span className="text-primary">{Math.round(metrics.targetCalories)} cal</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <CheckCircle className="h-5 w-5" />
            Your Personalized Plan Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Goal:</span>
              <div className="font-medium capitalize">{formData.goal} weight</div>
            </div>
            <div>
              <span className="text-muted-foreground">Daily Calories:</span>
              <div className="font-medium">{Math.round(metrics.targetCalories)} cal</div>
            </div>
            <div>
              <span className="text-muted-foreground">Meals:</span>
              <div className="font-medium">{formData.mealsPerDay} per day</div>
            </div>
            <div>
              <span className="text-muted-foreground">Activity Level:</span>
              <div className="font-medium capitalize">{formData.activityLevel}</div>
            </div>
          </div>
          
          {formData.healthConditions.length > 0 && !formData.healthConditions.includes("None") && (
            <div className="pt-2 border-t">
              <span className="text-muted-foreground text-sm">Health Considerations:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {formData.healthConditions.map((condition) => (
                  <Badge key={condition} variant="secondary" className="text-xs">
                    {condition}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={onPrev}>
          Back to Goals
        </Button>
        <Button 
          onClick={handleCreateAssistant} 
          disabled={isCreating}
          className="min-w-32"
        >
          {isCreating ? "Creating..." : "Create Your Assistant"}
        </Button>
      </div>
    </div>
  );
}