import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PersonalInfoForm } from "./PersonalInfoForm";
import { MetricsDisplay } from "./MetricsDisplay";
import { GoalSelection } from "./GoalSelection";
import { MealPlanSetup } from "./MealPlanSetup";
import { ProgressIndicator } from "./ProgressIndicator";
import { Activity, Calculator, Target, Utensils } from "lucide-react";

export interface FormData {
  // Personal Info
  gender: "male" | "female";
  age: number;
  weight: number;
  height: number;
  neck: number;
  waist: number;
  hip: number;
  activityLevel: string;
  healthConditions: string[];
  
  // Goals
  goal: "maintain" | "lose" | "gain";
  adaptationLevel: 1 | 2 | 3;
  
  // Meal Plan
  mealsPerDay: number;
}

export interface Metrics {
  bmr: number;
  bodyFat: number;
  bodyStatus: string;
  tdee: number;
  targetCalories: number;
}

const initialFormData: FormData = {
  gender: "male",
  age: 0,
  weight: 0,
  height: 0,
  neck: 0,
  waist: 0,
  hip: 0,
  activityLevel: "",
  healthConditions: [],
  goal: "maintain",
  adaptationLevel: 1,
  mealsPerDay: 3,
};

const steps = [
  { id: 1, title: "Personal Info", icon: Activity, color: "text-primary" },
  { id: 2, title: "Metrics", icon: Calculator, color: "text-warning" },
  { id: 3, title: "Goals", icon: Target, color: "text-success" },
  { id: 4, title: "Meal Plan", icon: Utensils, color: "text-purple-500" },
];

export function HealthDashboard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [metrics, setMetrics] = useState<Metrics>({
    bmr: 0,
    bodyFat: 0,
    bodyStatus: "Calculating...",
    tdee: 0,
    targetCalories: 0,
  });

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const updateMetrics = (newMetrics: Partial<Metrics>) => {
    setMetrics(prev => ({ ...prev, ...newMetrics }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-health bg-clip-text text-transparent mb-2">
          Health & Fitness Dashboard
        </h1>
        <p className="text-muted-foreground text-lg">
          Calculate your body metrics and create a personalized meal plan
        </p>
      </div>

      {/* Progress Indicator */}
      <ProgressIndicator steps={steps} currentStep={currentStep} />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Form Section */}
        <div className="lg:col-span-2">
          <Card className="shadow-card border-0 bg-gradient-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {(() => {
                  const currentStepData = steps.find(s => s.id === currentStep);
                  const IconComponent = currentStepData?.icon;
                  return IconComponent ? (
                    <IconComponent className={`h-5 w-5 ${currentStepData?.color}`} />
                  ) : null;
                })()}
                Step {currentStep}: {steps.find(s => s.id === currentStep)?.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentStep === 1 && (
                <PersonalInfoForm
                  formData={formData}
                  updateFormData={updateFormData}
                  updateMetrics={updateMetrics}
                  onNext={nextStep}
                />
              )}
              {currentStep === 2 && (
                <MetricsDisplay
                  metrics={metrics}
                  formData={formData}
                  onNext={nextStep}
                  onPrev={prevStep}
                />
              )}
              {currentStep === 3 && (
                <GoalSelection
                  formData={formData}
                  updateFormData={updateFormData}
                  updateMetrics={updateMetrics}
                  metrics={metrics}
                  onNext={nextStep}
                  onPrev={prevStep}
                />
              )}
              {currentStep === 4 && (
                <MealPlanSetup
                  formData={formData}
                  updateFormData={updateFormData}
                  metrics={metrics}
                  onPrev={prevStep}
                />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Summary Panel */}
        <div className="space-y-4">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="text-lg">Quick Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Age</span>
                <Badge variant="outline">{formData.age || "—"}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Weight</span>
                <Badge variant="outline">{formData.weight ? `${formData.weight} kg` : "—"}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Height</span>
                <Badge variant="outline">{formData.height ? `${formData.height} cm` : "—"}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">BMR</span>
                <Badge className="bg-primary">{metrics.bmr ? `${Math.round(metrics.bmr)} cal` : "—"}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">TDEE</span>
                <Badge className="bg-success">{metrics.tdee ? `${Math.round(metrics.tdee)} cal` : "—"}</Badge>
              </div>
            </CardContent>
          </Card>

          {metrics.targetCalories > 0 && (
            <Card className="shadow-soft border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg text-primary">Daily Target</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">
                    {Math.round(metrics.targetCalories)}
                  </div>
                  <div className="text-sm text-muted-foreground">calories/day</div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}