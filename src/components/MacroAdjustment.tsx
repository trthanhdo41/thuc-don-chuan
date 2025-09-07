import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Plus, Minus } from "lucide-react";
import { Metrics } from "./HealthDashboard";

interface MacroAdjustmentProps {
  metrics: Metrics;
  onNext: () => void;
  onPrev: () => void;
}

interface MacroData {
  carb: number;
  protein: number;
  fat: number;
}

const CALORIES_PER_GRAM = {
  carb: 4,
  protein: 4,
  fat: 9,
};

export function MacroAdjustment({ metrics, onNext, onPrev }: MacroAdjustmentProps) {
  // Default macro distribution: 40% carb, 30% protein, 30% fat
  const [macros, setMacros] = useState<MacroData>({
    carb: 40,
    protein: 30,
    fat: 30,
  });

  const adjustMacro = (macroType: keyof MacroData, change: number) => {
    setMacros(prev => {
      const newMacros = { ...prev };
      const newValue = Math.max(5, Math.min(80, prev[macroType] + change));
      const actualChange = newValue - prev[macroType];
      
      if (actualChange === 0) return prev;

      newMacros[macroType] = newValue;

      if (macroType === 'carb') {
        // When adjusting carb, distribute change equally between protein and fat
        const redistributeAmount = actualChange / 2;
        newMacros.protein = Math.max(5, Math.min(80, prev.protein - redistributeAmount));
        newMacros.fat = Math.max(5, Math.min(80, prev.fat - redistributeAmount));
      } else if (macroType === 'protein') {
        // When adjusting protein, all change goes to fat
        newMacros.fat = Math.max(5, Math.min(80, prev.fat - actualChange));
      } else if (macroType === 'fat') {
        // When adjusting fat, all change goes to protein
        newMacros.protein = Math.max(5, Math.min(80, prev.protein - actualChange));
      }

      // Ensure total is 100% (small adjustments for rounding)
      const total = newMacros.carb + newMacros.protein + newMacros.fat;
      if (total !== 100) {
        const diff = 100 - total;
        // Apply small correction to the largest macro
        const largest = Object.keys(newMacros).reduce((a, b) => 
          newMacros[a as keyof MacroData] > newMacros[b as keyof MacroData] ? a : b
        ) as keyof MacroData;
        newMacros[largest] += diff;
      }

      return newMacros;
    });
  };

  const calculateGrams = (percentage: number, totalCalories: number, macroType: keyof MacroData) => {
    const calories = (percentage / 100) * totalCalories;
    return Math.round(calories / CALORIES_PER_GRAM[macroType]);
  };

  const calculateCalories = (percentage: number, totalCalories: number) => {
    return Math.round((percentage / 100) * totalCalories);
  };

  // Save macro data to localStorage
  useEffect(() => {
    localStorage.setItem('macroData', JSON.stringify(macros));
  }, [macros]);

  // Load macro data from localStorage on mount
  useEffect(() => {
    const savedMacros = localStorage.getItem('macroData');
    if (savedMacros) {
      setMacros(JSON.parse(savedMacros));
    }
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">Điều Chỉnh Macro</h3>
        <p className="text-muted-foreground">
          Tùy chỉnh tỷ lệ các macro phù hợp với mục tiêu của bạn
        </p>
      </div>

      {metrics.targetCalories > 0 && (
        <Card className="bg-gradient-primary/10 border-primary/20 mb-6">
          <CardHeader>
            <CardTitle className="text-primary text-center">
              Calo mục tiêu: {Math.round(metrics.targetCalories)} cal/ngày
            </CardTitle>
          </CardHeader>
        </Card>
      )}

      {/* Macro Adjustment Cards */}
      <div className="space-y-4">
        {/* Carbohydrates */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="text-orange-600">Carbohydrate</span>
              <span className="text-sm font-normal">{macros.carb.toFixed(1)}%</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={macros.carb} className="h-3" />
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => adjustMacro('carb', -5)}
                  disabled={macros.carb <= 5}
                >
                  <Minus className="h-4 w-4" />
                  5%
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => adjustMacro('carb', 5)}
                  disabled={macros.carb >= 80}
                >
                  <Plus className="h-4 w-4" />
                  5%
                </Button>
              </div>
              <div className="text-sm text-muted-foreground">
                {calculateGrams(macros.carb, metrics.targetCalories, 'carb')}g 
                ({calculateCalories(macros.carb, metrics.targetCalories)} cal)
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Protein */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="text-blue-600">Protein</span>
              <span className="text-sm font-normal">{macros.protein.toFixed(1)}%</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={macros.protein} className="h-3" />
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => adjustMacro('protein', -5)}
                  disabled={macros.protein <= 5}
                >
                  <Minus className="h-4 w-4" />
                  5%
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => adjustMacro('protein', 5)}
                  disabled={macros.protein >= 80}
                >
                  <Plus className="h-4 w-4" />
                  5%
                </Button>
              </div>
              <div className="text-sm text-muted-foreground">
                {calculateGrams(macros.protein, metrics.targetCalories, 'protein')}g 
                ({calculateCalories(macros.protein, metrics.targetCalories)} cal)
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Fat */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="text-green-600">Fat</span>
              <span className="text-sm font-normal">{macros.fat.toFixed(1)}%</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={macros.fat} className="h-3" />
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => adjustMacro('fat', -5)}
                  disabled={macros.fat <= 5}
                >
                  <Minus className="h-4 w-4" />
                  5%
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => adjustMacro('fat', 5)}
                  disabled={macros.fat >= 80}
                >
                  <Plus className="h-4 w-4" />
                  5%
                </Button>
              </div>
              <div className="text-sm text-muted-foreground">
                {calculateGrams(macros.fat, metrics.targetCalories, 'fat')}g 
                ({calculateCalories(macros.fat, metrics.targetCalories)} cal)
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary */}
      <Card className="bg-gradient-card border-primary/20">
        <CardHeader>
          <CardTitle className="text-center">Tổng quan Macro</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-orange-600 font-semibold">Carbs</div>
              <div className="text-2xl font-bold">{macros.carb.toFixed(1)}%</div>
              <div className="text-sm text-muted-foreground">
                {calculateGrams(macros.carb, metrics.targetCalories, 'carb')}g
              </div>
            </div>
            <div>
              <div className="text-blue-600 font-semibold">Protein</div>
              <div className="text-2xl font-bold">{macros.protein.toFixed(1)}%</div>
              <div className="text-sm text-muted-foreground">
                {calculateGrams(macros.protein, metrics.targetCalories, 'protein')}g
              </div>
            </div>
            <div>
              <div className="text-green-600 font-semibold">Fat</div>
              <div className="text-2xl font-bold">{macros.fat.toFixed(1)}%</div>
              <div className="text-sm text-muted-foreground">
                {calculateGrams(macros.fat, metrics.targetCalories, 'fat')}g
              </div>
            </div>
          </div>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Tổng: {(macros.carb + macros.protein + macros.fat).toFixed(1)}%
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={onPrev}>
          Back to Goals
        </Button>
        <Button onClick={onNext}>
          Continue to Meal Plan
        </Button>
      </div>
    </div>
  );
}