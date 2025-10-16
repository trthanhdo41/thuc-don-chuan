import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Activity, Calculator, Target, Utensils } from "lucide-react";
import { CustomerInfoForm, CustomerData } from "./CustomerInfoForm";
import { PersonalInfoForm } from "./PersonalInfoForm";
import { GoalSelection } from "./GoalSelection";
import { MealPlanSetup } from "./MealPlanSetup";
import { ProgressIndicator } from "./ProgressIndicator";
import { MetricsDisplay } from "./MetricsDisplay";
import { FormData as HealthFormData, Metrics as HealthMetrics } from "./HealthDashboard";

interface User {
  id: number;
  name: string;
  phone: string;
  description: string;
  expirationDate: string;
  status: "active" | "inactive";
  hasDistributionPermission: boolean;
  creditLimit?: string;
  tags: string[];
}

interface UserManagementPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingUser?: User | null;
}

const steps = [
  { id: 0, title: "Thông tin khách hàng", icon: Activity, color: "text-primary" },
  { id: 1, title: "Thông tin cá nhân", icon: Calculator, color: "text-warning" },
  { id: 2, title: "Metrics", icon: Calculator, color: "text-warning" },
  { id: 3, title: "Mục tiêu sức khỏe", icon: Target, color: "text-success" },
  { id: 4, title: "Thiết lập chế độ ăn", icon: Utensils, color: "text-purple-500" },
];

const activityMultipliers = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9
};

export function UserManagementPopup({ open, onOpenChange, editingUser }: UserManagementPopupProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [customerData, setCustomerData] = useState<CustomerData>({
    customerName: "",
    email: "",
    phone: "",
    notes: "",
    expirationDate: "",
    tags: []
  });
  
  const [formData, setFormData] = useState<HealthFormData>({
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
  });
  
  const [metrics, setMetrics] = useState<HealthMetrics>({
    bmr: 0,
    bodyFat: 0,
    bodyStatus: "Calculating...",
    tdee: 0,
    targetCalories: 0,
  });

  useEffect(() => {
    if (editingUser) {
      setCustomerData({
        customerName: editingUser.name,
        email: "",
        phone: editingUser.phone,
        notes: editingUser.description,
        expirationDate: "",
        tags: []
      });
    }
  }, [editingUser]);

  const updateCustomerData = (data: Partial<CustomerData>) => {
    setCustomerData(prev => ({ ...prev, ...data }));
  };

  const updateFormData = (data: Partial<HealthFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const updateMetrics = (newMetrics: Partial<HealthMetrics>) => {
    setMetrics(prev => ({ ...prev, ...newMetrics }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const renderStep = () => {
    // For customer info step (step 0)
    if (currentStep === 0) {
      return (
        <CustomerInfoForm
          formData={customerData}
          updateFormData={updateCustomerData}
          onNext={() => setCurrentStep(1)}
        />
      );
    }
    
    // For health dashboard steps (steps 1-4)
    switch (currentStep) {
      case 1:
        return (
          <PersonalInfoForm
            formData={formData}
            updateFormData={updateFormData}
            updateMetrics={updateMetrics}
            onNext={nextStep}
          />
        );
      case 2:
        return (
          <MetricsDisplay
            metrics={metrics}
            formData={formData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 3:
        return (
          <GoalSelection
            formData={formData}
            updateFormData={updateFormData}
            updateMetrics={updateMetrics}
            metrics={metrics}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 4:
        return (
          <MealPlanSetup
            formData={formData}
            updateFormData={updateFormData}
            metrics={metrics}
            onPrev={prevStep}
          />
        );
      default:
        return null;
    }
  };

  const handleClose = () => {
    setCurrentStep(0);
    setCustomerData({
      customerName: "",
      email: "",
      phone: "",
      notes: "",
      expirationDate: "",
      tags: []
    });
    setFormData({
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
    });
    setMetrics({
      bmr: 0,
      bodyFat: 0,
      bodyStatus: "Calculating...",
      tdee: 0,
      targetCalories: 0,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            {currentStep > 0 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={prevStep}
                className="shrink-0"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
            )}
            <div>
              <DialogTitle className="text-2xl font-bold">
                {editingUser ? "Chỉnh sửa thông tin người dùng" : "Điền thông tin người dùng"}
              </DialogTitle>
              <p className="text-muted-foreground">
                thể hiện thông tin người dùng và các thông số cá nhân để trợ lý tính toán dựa vào các thông số này
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <ProgressIndicator currentStep={currentStep} steps={steps} />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {renderStep()}
            </div>
            
            {currentStep > 1 && (
              <div className="lg:col-span-1">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Metrics Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>BMR:</span>
                      <span>{metrics.bmr ? `${Math.round(metrics.bmr)} cal` : "—"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Body Fat:</span>
                      <span>{metrics.bodyFat ? `${metrics.bodyFat.toFixed(1)}%` : "—"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>TDEE:</span>
                      <span>{metrics.tdee ? `${Math.round(metrics.tdee)} cal` : "—"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span>{metrics.bodyStatus}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}