import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PersonalInfoForm } from "./PersonalInfoForm";
import { MetricsDisplay } from "./MetricsDisplay";
import { GoalSelection } from "./GoalSelection";
import { MacroAdjustment } from "./MacroAdjustment";
import { MealPlanSetup } from "./MealPlanSetup";
import { ProgressIndicator } from "./ProgressIndicator";
import { Activity, Calculator, Target, Zap, Utensils } from "lucide-react";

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
  { id: 4, title: "Macro", icon: Zap, color: "text-orange-500" },
  { id: 5, title: "Meal Plan", icon: Utensils, color: "text-purple-500" },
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

  // Load saved data from localStorage on mount
  useEffect(() => {
    const savedFormData = localStorage.getItem('healthFormData');
    const savedMetrics = localStorage.getItem('healthMetrics');
    const savedStep = localStorage.getItem('healthCurrentStep');

    if (savedFormData) {
      setFormData(JSON.parse(savedFormData));
    }
    if (savedMetrics) {
      setMetrics(JSON.parse(savedMetrics));
    }
    if (savedStep) {
      setCurrentStep(parseInt(savedStep));
    }
  }, []);

  const updateFormData = (updates: Partial<FormData>) => {
    const newFormData = { ...formData, ...updates };
    setFormData(newFormData);
    localStorage.setItem('healthFormData', JSON.stringify(newFormData));
  };

  const updateMetrics = (newMetrics: Partial<Metrics>) => {
    const updatedMetrics = { ...metrics, ...newMetrics };
    setMetrics(updatedMetrics);
    localStorage.setItem('healthMetrics', JSON.stringify(updatedMetrics));
  };

  const setStep = (step: number) => {
    setCurrentStep(step);
    localStorage.setItem('healthCurrentStep', step.toString());
  };

  const nextStep = () => {
    if (currentStep < 5) {
      setStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setStep(currentStep - 1);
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

      {/* Tab Navigation */}
      <Tabs value={currentStep.toString()} onValueChange={(value) => setStep(parseInt(value))} className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-8">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <TabsTrigger 
                key={step.id} 
                value={step.id.toString()}
                className="flex items-center gap-2 text-xs"
              >
                <IconComponent className={`h-4 w-4 ${step.color}`} />
                <span className="hidden sm:inline">{step.title}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
                <TabsContent value="1" className="mt-0">
                  <PersonalInfoForm
                    formData={formData}
                    updateFormData={updateFormData}
                    updateMetrics={updateMetrics}
                    onNext={nextStep}
                  />
                </TabsContent>
                <TabsContent value="2" className="mt-0">
                  <MetricsDisplay
                    metrics={metrics}
                    formData={formData}
                    onNext={nextStep}
                    onPrev={prevStep}
                  />
                </TabsContent>
                <TabsContent value="3" className="mt-0">
                  <GoalSelection
                    formData={formData}
                    updateFormData={updateFormData}
                    updateMetrics={updateMetrics}
                    metrics={metrics}
                    onNext={nextStep}
                    onPrev={prevStep}
                  />
                </TabsContent>
                <TabsContent value="4" className="mt-0">
                  <MacroAdjustment
                    metrics={metrics}
                    onNext={nextStep}
                    onPrev={prevStep}
                  />
                </TabsContent>
                <TabsContent value="5" className="mt-0">
                  <MealPlanSetup
                    formData={formData}
                    updateFormData={updateFormData}
                    metrics={metrics}
                    onPrev={prevStep}
                  />
                </TabsContent>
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
      </Tabs>
    </div>
  );
}