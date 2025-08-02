import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/30 to-primary/10 flex items-center justify-center">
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
    </div>
  );
};

export default Index;
