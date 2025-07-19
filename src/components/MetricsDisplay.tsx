import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FormData, Metrics } from "./HealthDashboard";
import { Activity, TrendingUp, Zap, Target } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface MetricsDisplayProps {
  metrics: Metrics;
  formData: FormData;
  onNext: () => void;
  onPrev: () => void;
}

export function MetricsDisplay({ metrics, formData, onNext, onPrev }: MetricsDisplayProps) {
  const getBodyStatusColor = (status: string) => {
    switch (status) {
      case "Mỡ thiết yếu": return "text-destructive";
      case "Vận động viên": return "text-success";
      case "Thể hình/Thể dục": return "text-success";
      case "Trung bình chấp nhận": return "text-warning";
      case "Thừa cân/Béo phì": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const getBodyStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Mỡ thiết yếu": return "destructive";
      case "Vận động viên": return "default";
      case "Thể hình/Thể dục": return "default";
      case "Trung bình chấp nhận": return "outline";
      case "Thừa cân/Béo phì": return "destructive";
      default: return "outline";
    }
  };

  const MetricCard = ({ 
    title, 
    value, 
    unit, 
    icon: Icon, 
    description, 
    isCalculating = false 
  }: { 
    title: string; 
    value: number | string; 
    unit?: string; 
    icon: any; 
    description: string;
    isCalculating?: boolean;
  }) => (
    <Card className="shadow-soft border-primary/10">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
          <Icon className="h-4 w-4 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isCalculating ? (
          <Skeleton className="h-8 w-24 mb-2" />
        ) : (
          <div className="text-2xl font-bold text-foreground mb-1">
            {typeof value === "number" ? Math.round(value) : value}
            {unit && <span className="text-sm text-muted-foreground ml-1">{unit}</span>}
          </div>
        )}
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );

  const isCalculating = metrics.bmr === 0 || metrics.tdee === 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">Your Body Metrics</h3>
        <p className="text-muted-foreground">
          These calculations are based on the information you provided
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MetricCard
          title="BMR (Basal Metabolic Rate)"
          value={metrics.bmr}
          unit="cal/day"
          icon={Zap}
          description="Calories your body burns at rest"
          isCalculating={isCalculating}
        />

        <MetricCard
          title="Body Fat Percentage"
          value={metrics.bodyFat}
          unit="%"
          icon={Activity}
          description="Estimated body fat percentage"
          isCalculating={isCalculating}
        />

        <MetricCard
          title="TDEE (Total Daily Energy)"
          value={metrics.tdee}
          unit="cal/day"
          icon={TrendingUp}
          description="Total calories burned including activity"
          isCalculating={isCalculating}
        />

        <Card className="shadow-soft border-primary/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <Target className="h-4 w-4 text-primary" />
              Body Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isCalculating ? (
              <Skeleton className="h-8 w-24 mb-2" />
            ) : (
              <div className="mb-2">
                <Badge 
                  variant={getBodyStatusBadgeVariant(metrics.bodyStatus)}
                  className="text-sm"
                >
                  {metrics.bodyStatus}
                </Badge>
              </div>
            )}
            <p className="text-xs text-muted-foreground">Based on your body fat percentage</p>
          </CardContent>
        </Card>
      </div>

      {/* Additional Info */}
      {!isCalculating && (
        <Card className="bg-accent/50 border-primary/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <h4 className="font-medium mb-2">Understanding Your Results</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>• BMR represents your baseline calorie needs</p>
                <p>• TDEE includes your activity level for total daily needs</p>
                <p>• Body fat % is estimated using Navy method calculations</p>
                <p>• These are estimates - consult healthcare providers for precise measurements</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={onPrev}>
          Back to Personal Info
        </Button>
        <Button onClick={onNext} disabled={isCalculating}>
          Continue to Goals
        </Button>
      </div>
    </div>
  );
}