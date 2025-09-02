import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { FormData, Metrics } from "./HealthDashboard";
import { calculateMetrics } from "../utils/calculations";
import { User, Ruler, Scale, Activity } from "lucide-react";
import { addHistoryItem } from "./HistorySection";

interface PersonalInfoFormProps {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
  updateMetrics: (metrics: Partial<Metrics>) => void;
  onNext: () => void;
}

const activityLevels = [
  { value: "sedentary", label: "Sedentary", multiplier: 1.2 },
  { value: "light", label: "Light (1–2 days/week)", multiplier: 1.375 },
  { value: "moderate", label: "Moderate (3–5 days/week)", multiplier: 1.55 },
  { value: "intense", label: "Intense (6–7 days/week)", multiplier: 1.725 },
  { value: "athlete", label: "Athlete (2 sessions/day)", multiplier: 1.9 },
];

const healthConditions = [
  "Heart-related",
  "Diabetes", 
  "Liver problem",
  "None"
];

export function PersonalInfoForm({ formData, updateFormData, updateMetrics, onNext }: PersonalInfoFormProps) {
  
  // Auto-calculate metrics when form data changes
  useEffect(() => {
    if (formData.age && formData.weight && formData.height && formData.neck && formData.waist && formData.activityLevel) {
      const activityMultiplier = activityLevels.find(level => level.value === formData.activityLevel)?.multiplier || 1.2;
      const metrics = calculateMetrics(formData, activityMultiplier);
      updateMetrics(metrics);
    }
  }, [formData, updateMetrics]);

  const toggleHealthCondition = (condition: string) => {
    const conditions = [...formData.healthConditions];
    if (condition === "None") {
      updateFormData({ healthConditions: conditions.includes("None") ? [] : ["None"] });
    } else {
      const filtered = conditions.filter(c => c !== "None");
      if (filtered.includes(condition)) {
        updateFormData({ healthConditions: filtered.filter(c => c !== condition) });
      } else {
        updateFormData({ healthConditions: [...filtered, condition] });
      }
    }
  };

  const isFormValid = () => {
    return formData.age > 0 && 
           formData.weight > 0 && 
           formData.height > 0 && 
           formData.neck > 0 && 
           formData.waist > 0 && 
           (formData.gender === "male" || formData.hip > 0) &&
           formData.activityLevel &&
           formData.healthConditions.length > 0;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Gender Selection */}
      <div className="space-y-3">
        <Label className="text-base font-medium flex items-center gap-2">
          <User className="h-4 w-4 text-primary" />
          Gender
        </Label>
        <div className="flex gap-3">
          <Button
            type="button"
            variant={formData.gender === "male" ? "default" : "outline"}
            onClick={() => updateFormData({ gender: "male" })}
            className="flex-1"
          >
            Male
          </Button>
          <Button
            type="button"
            variant={formData.gender === "female" ? "default" : "outline"}
            onClick={() => updateFormData({ gender: "female" })}
            className="flex-1"
          >
            Female
          </Button>
        </div>
      </div>

      {/* Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="age">Age (years)</Label>
          <Input
            id="age"
            type="number"
            placeholder="25"
            value={formData.age || ""}
            onChange={(e) => updateFormData({ age: parseInt(e.target.value) || 0 })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="weight" className="flex items-center gap-1">
            <Scale className="h-3 w-3 text-primary" />
            Weight (kg)
          </Label>
          <Input
            id="weight"
            type="number"
            placeholder="70"
            value={formData.weight || ""}
            onChange={(e) => updateFormData({ weight: parseFloat(e.target.value) || 0 })}
          />
        </div>
      </div>

      {/* Measurements */}
      <div className="space-y-4">
        <Label className="text-base font-medium flex items-center gap-2">
          <Ruler className="h-4 w-4 text-primary" />
          Body Measurements
        </Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="height">Height (cm)</Label>
            <Input
              id="height"
              type="number"
              placeholder="170"
              value={formData.height || ""}
              onChange={(e) => updateFormData({ height: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="neck">Neck circumference (cm)</Label>
            <Input
              id="neck"
              type="number"
              placeholder="35"
              value={formData.neck || ""}
              onChange={(e) => updateFormData({ neck: parseFloat(e.target.value) || 0 })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="waist">Waist circumference (cm)</Label>
            <Input
              id="waist"
              type="number"
              placeholder="80"
              value={formData.waist || ""}
              onChange={(e) => updateFormData({ waist: parseFloat(e.target.value) || 0 })}
            />
          </div>
          {formData.gender === "female" && (
            <div className="space-y-2 animate-slide-in">
              <Label htmlFor="hip">Hip circumference (cm)</Label>
              <Input
                id="hip"
                type="number"
                placeholder="90"
                value={formData.hip || ""}
                onChange={(e) => updateFormData({ hip: parseFloat(e.target.value) || 0 })}
              />
            </div>
          )}
        </div>
      </div>

      {/* Activity Level */}
      <div className="space-y-3">
        <Label className="text-base font-medium flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" />
          Physical Activity Level
        </Label>
        <Select value={formData.activityLevel} onValueChange={(value) => updateFormData({ activityLevel: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select your activity level" />
          </SelectTrigger>
          <SelectContent>
            {activityLevels.map((level) => (
              <SelectItem key={level.value} value={level.value}>
                {level.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Health Conditions */}
      <div className="space-y-3">
        <Label className="text-base font-medium">Health Conditions</Label>
        <div className="flex flex-wrap gap-2">
          {healthConditions.map((condition) => (
            <Badge
              key={condition}
              variant={formData.healthConditions.includes(condition) ? "default" : "outline"}
              className="cursor-pointer hover:bg-primary/80 transition-colors"
              onClick={() => toggleHealthCondition(condition)}
            >
              {condition}
            </Badge>
          ))}
        </div>
      </div>

      {/* Continue Button */}
      <div className="flex justify-end pt-6">
        <Button 
          onClick={() => {
            // Track nutrition update in history
            addHistoryItem({
              type: 'nutrition-update',
              title: 'Cập nhật thông số cơ thể',
              description: `Cập nhật chiều cao ${formData.height}cm, cân nặng ${formData.weight}kg`,
              details: { 
                height: formData.height, 
                weight: formData.weight, 
                age: formData.age,
                activityLevel: formData.activityLevel 
              }
            });
            onNext();
          }} 
          disabled={!isFormValid()}
          className="min-w-32"
        >
          Continue to Metrics
        </Button>
      </div>
    </div>
  );
}