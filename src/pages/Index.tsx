import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { VoucherGoalCard } from "@/components/VoucherGoalCard";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/30 to-primary/10 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold">Chào mừng đến Mealplan.vn</h1>
          <p className="text-lg text-muted-foreground">Nền tảng quản lý dinh dưỡng và sức khỏe</p>
          <Button 
            onClick={() => navigate("/dashboard")}
            size="lg"
            className="px-8 py-3"
          >
            Đi đến Dashboard
          </Button>
        </div>
        
        <div className="w-full">
          <VoucherGoalCard />
        </div>
      </div>
    </div>
  );
};

export default Index;
