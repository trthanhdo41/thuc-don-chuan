import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { FormData, Metrics } from "./HealthDashboard";
import { Target, TrendingUp, TrendingDown, Minus, Info } from "lucide-react";
import { useEffect } from "react";

interface GoalSelectionProps {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
  updateMetrics: (metrics: Partial<Metrics>) => void;
  metrics: Metrics;
  onNext: () => void;
  onPrev: () => void;
}

const goals = [
  { 
    value: "maintain", 
    label: "Maintain Weight", 
    icon: Minus, 
    description: "Keep your current weight stable",
    multiplier: 1.0
  },
  { 
    value: "lose", 
    label: "Lose Weight", 
    icon: TrendingDown, 
    description: "Create a caloric deficit for weight loss",
    multiplier: 0.8
  },
  { 
    value: "gain", 
    label: "Gain Weight", 
    icon: TrendingUp, 
    description: "Create a caloric surplus for weight gain",
    multiplier: 1.2
  },
];

export function GoalSelection({ formData, updateFormData, updateMetrics, metrics, onNext, onPrev }: GoalSelectionProps) {
  
  // Calculate target calories when goal or adaptation level changes
  useEffect(() => {
    if (metrics.tdee > 0) {
      const goal = goals.find(g => g.value === formData.goal);
      if (goal) {
        let targetCalories = metrics.tdee * goal.multiplier;
        
        // Apply adaptation level adjustment
        if (formData.goal === "lose") {
          targetCalories -= (formData.adaptationLevel * 200); // More aggressive deficit
        } else if (formData.goal === "gain") {
          targetCalories += (formData.adaptationLevel * 200); // More aggressive surplus
        }
        
        updateMetrics({ targetCalories });
      }
    }
  }, [formData.goal, formData.adaptationLevel, metrics.tdee, updateMetrics]);

  const selectedGoal = goals.find(g => g.value === formData.goal);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">Choose Your Goal</h3>
        <p className="text-muted-foreground">
          Select what you want to achieve with your nutrition plan
        </p>
      </div>

      {/* Goal Selection */}
      <div className="space-y-4">
        <Label className="text-base font-medium">Primary Goal</Label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {goals.map((goal) => {
            const IconComponent = goal.icon;
            const isSelected = formData.goal === goal.value;
            
            return (
              <Card 
                key={goal.value}
                className={`cursor-pointer transition-all duration-200 hover:shadow-step ${
                  isSelected 
                    ? "ring-2 ring-primary bg-primary/5 shadow-step" 
                    : "hover:bg-accent/50"
                }`}
                onClick={() => updateFormData({ goal: goal.value as any })}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <IconComponent className={`h-4 w-4 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                    {goal.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">{goal.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Adaptation Level */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Label className="text-base font-medium">Adaptation Level</Label>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Info className="h-4 w-4 text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent className="max-w-sm">
                <p>The higher the level, the more aggressive the calorie adjustment. Start slow if you're new.</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        
        <Select 
          value={formData.adaptationLevel.toString()} 
          onValueChange={(value) => updateFormData({ adaptationLevel: parseInt(value) as 1 | 2 | 3 })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select adaptation level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">Level 1 - Gentle approach</SelectItem>
            <SelectItem value="2">Level 2 - Moderate approach</SelectItem>
            <SelectItem value="3">Level 3 - Aggressive approach</SelectItem>
          </SelectContent>
        </Select>
        
        <div className="text-sm text-muted-foreground">
          {formData.adaptationLevel === 1 && "Recommended for beginners or those with metabolic concerns"}
          {formData.adaptationLevel === 2 && "Good balance between results and sustainability"}
          {formData.adaptationLevel === 3 && "For experienced individuals ready for aggressive changes"}
        </div>
      </div>

      {/* Target Calories Display */}
      {metrics.targetCalories > 0 && (
        <Card className="bg-gradient-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Target className="h-5 w-5" />
              Your Daily Calorie Target
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {Math.round(metrics.targetCalories)} calories
              </div>
              <div className="text-sm text-muted-foreground mb-4">
                Based on your {selectedGoal?.label.toLowerCase()} goal with level {formData.adaptationLevel} intensity
              </div>
              
              {/* Goal-specific advice */}
              <div className="text-xs text-muted-foreground bg-background/50 p-3 rounded-lg">
                {formData.goal === "lose" && (
                  <p>💡 This creates a caloric deficit to promote healthy weight loss. Stay hydrated and prioritize protein intake.</p>
                )}
                {formData.goal === "gain" && (
                  <p>💡 This creates a caloric surplus to support healthy weight gain. Focus on nutrient-dense foods and strength training.</p>
                )}
                {formData.goal === "maintain" && (
                  <p>💡 This maintains your current weight while supporting your activity level. Perfect for body recomposition.</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={onPrev}>
          Back to Metrics
        </Button>
        <Button onClick={onNext}>
          Continue to Meal Plan
        </Button>
      </div>
    </div>
  );
}