import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Home, 
  Book, 
  Apple, 
  Users, 
  MessageCircle,
  Gift,
  ChefHat,
  Clock,
  Bell,
  Heart,
  DollarSign
} from "lucide-react";
import { HealthDashboard } from "./HealthDashboard";
import { LibrarySection } from "./LibrarySection";
import { RecipeDetail } from "./RecipeDetail";
import { DistributionPage } from "./DistributionPage";
import { GiftPopup } from "./GiftPopup";
import { ChatAssistantPopup } from "./ChatAssistantPopup";
import { CreditsPopup } from "./CreditsPopup";
import { PricingPage } from "./PricingPage";
import { PersonalizedNutritionCard } from "./PersonalizedNutritionCard";

export function Dashboard() {
  const [activeView, setActiveView] = useState<"home" | "nutrition" | "library" | "recipe-detail" | "distribution" | "pricing">("home");
  const [selectedRecipeId, setSelectedRecipeId] = useState<number | null>(null);
  const [showGiftPopup, setShowGiftPopup] = useState(false);
  const [showChatPopup, setShowChatPopup] = useState(false);
  const [showCreditsPopup, setShowCreditsPopup] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);

  // Mock nutrition data - this would normally come from the nutrition form
  const [nutritionData] = useState(() => {
    // Simulate saved nutrition data
    const savedData = localStorage.getItem('nutritionData');
    if (savedData) {
      return JSON.parse(savedData);
    }
    return null;
  });

  const handleRecipeClick = (recipeId: number) => {
    setSelectedRecipeId(recipeId);
    setActiveView("recipe-detail");
  };

  const handleShowFavorites = (show: boolean) => {
    setShowFavorites(show);
  };

  const sidebarItems = [
    { icon: Home, label: "Trang chủ", id: "home" },
    { icon: Book, label: "Thư viện", id: "library" },
    { icon: Apple, label: "Dinh dưỡng", id: "nutrition" },
    { icon: Users, label: "Phân phối", id: "distribution" },
    { icon: MessageCircle, label: "Chat với trợ lý", id: "execute" },
  ];

  const mealOptions = [
    { 
      title: "Sáng", 
      image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
      description: "Bữa sáng bổ dưỡng"
    },
    { 
      title: "Trưa", 
      image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
      description: "Bữa trưa đầy đủ"
    },
    { 
      title: "Chiều", 
      image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
      description: "Bữa chiều nhẹ nhàng"
    },
    { 
      title: "Tối", 
      image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
      description: "Bữa tối lành mạnh"
    },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div className="w-16 bg-card border-r border-border flex flex-col items-center py-4 space-y-4">
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-sm">M</span>
        </div>
        
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id as any)}
            className={`p-2 rounded-lg transition-colors hover:bg-accent group relative ${
              activeView === item.id ? "bg-accent text-accent-foreground" : "text-muted-foreground"
            }`}
          >
            <item.icon className="h-5 w-5" />
            <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {item.label}
            </div>
          </button>
        ))}
        
        <div className="flex-1" />
        
        {/* Bảng giá button */}
        <button
          onClick={() => setActiveView("pricing")}
          className="p-2 rounded-lg transition-colors hover:bg-accent text-muted-foreground group relative"
        >
          <DollarSign className="h-5 w-5" />
          <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            bảng giá
          </div>
        </button>
        
        {/* Gift box icon */}
        <button
          onClick={() => setShowGiftPopup(true)}
          className="p-2 rounded-lg transition-colors hover:bg-accent text-muted-foreground"
        >
          <Gift className="h-5 w-5" />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-warning" />
              <span className="text-sm text-muted-foreground">Limited time special deal expires in:</span>
              <div className="flex space-x-1">
                <Badge variant="outline">04</Badge>
                <Badge variant="outline">13</Badge>
                <Badge variant="outline">20</Badge>
                <Badge variant="outline">50</Badge>
              </div>
              <Button 
                size="sm" 
                className="bg-orange-500 hover:bg-orange-600 text-white"
                onClick={() => setActiveView("pricing")}
              >
                Nâng cấp trải nghiệm
              </Button>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge 
              variant="outline" 
              className="bg-purple-100 text-purple-700 cursor-pointer hover:bg-purple-200 transition-colors"
              onClick={() => setActiveView("pricing")}
            >
              Gia hạn 1 năm
            </Badge>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              Chat với trợ lý
            </Button>
            <div className="flex items-center space-x-2">
              <Heart className="h-4 w-4" />
              <Bell className="h-4 w-4" />
              <div className="flex items-center space-x-2">
                <span className="text-sm">Hi, Bro Nguyên</span>
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground text-xs">BN</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6">
          {activeView === "home" && (
            <div className="space-y-6">
              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
                {/* Left side - Meal Selection */}
                <Card className="bg-gradient-to-br from-slate-800 to-slate-900 text-white p-6">
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold">
                      Hôm Nay<br />
                      bạn muốn ăn thế nào?
                    </h2>
                    <p className="text-slate-300">
                      Tạo thực đơn phù hợp với chính bạn -<br />
                      Nấu ngay bây giờ nào!
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3 mt-6">
                      {mealOptions.map((meal) => (
                        <div
                          key={meal.title}
                          className="relative group cursor-pointer rounded-lg overflow-hidden"
                        >
                          <div className="aspect-square bg-slate-700 rounded-lg flex items-center justify-center">
                            <span className="text-sm font-medium">{meal.title}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
                
                {/* Center - Video Section (Red Box) */}
                <Card className="bg-slate-900 p-0 overflow-hidden">
                  <div className="h-full bg-slate-800 flex items-center justify-center text-white">
                    <div className="text-center">
                      <h3 className="text-xl font-bold mb-2">ClickDesigns</h3>
                      <p className="text-sm">Walkthrough</p>
                      <Button className="mt-4 bg-green-500 hover:bg-green-600">
                        Watch Now
                      </Button>
                      <div className="mt-4">
                        <Button
                          onClick={() => setActiveView("nutrition")}
                          variant="outline"
                          className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white"
                        >
                          <ChefHat className="mr-2 h-4 w-4" />
                          Tạo trợ lý Dinh Dưỡng
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Bottom - Personalized Nutrition Info (moved from right side) */}
              <div className="w-full">
                <PersonalizedNutritionCard 
                  nutritionData={nutritionData} 
                  onCreateNutrition={() => setActiveView("nutrition")}
                />
              </div>
            </div>
          )}

          {activeView === "library" && (
            <div className="max-w-none">
              <div className="mb-4">
                <Button
                  variant="outline"
                  onClick={() => setActiveView("home")}
                  className="mb-4"
                >
                  ← Quay lại trang chủ
                </Button>
              </div>
              <LibrarySection 
                onRecipeClick={handleRecipeClick} 
                showFavorites={showFavorites}
                onShowFavorites={handleShowFavorites}
              />
            </div>
          )}

          {activeView === "recipe-detail" && (
            <div className="max-w-none">
              <div className="mb-4">
                <Button
                  variant="outline"
                  onClick={() => setActiveView("library")}
                  className="mb-4"
                >
                  ← Quay lại thư viện
                </Button>
              </div>
              <RecipeDetail recipeId={selectedRecipeId || 1} />
            </div>
          )}

          {activeView === "nutrition" && (
            <div className="max-w-none">
              <div className="mb-4">
                <Button
                  variant="outline"
                  onClick={() => setActiveView("home")}
                  className="mb-4"
                >
                  ← Quay lại trang chủ
                </Button>
              </div>
              <HealthDashboard />
            </div>
          )}

          {activeView === "distribution" && (
            <div className="max-w-none">
              <div className="mb-4">
                <Button
                  variant="outline"
                  onClick={() => setActiveView("home")}
                  className="mb-4"
                >
                  ← Quay lại trang chủ
                </Button>
              </div>
              <DistributionPage />
            </div>
          )}

          {activeView === "pricing" && (
            <div className="max-w-none">
              <div className="mb-4">
                <Button
                  variant="outline"
                  onClick={() => setActiveView("home")}
                  className="mb-4"
                >
                  ← Quay lại trang chủ
                </Button>
              </div>
              <PricingPage />
            </div>
          )}
        </div>
      </div>

      {/* Popups */}
      <GiftPopup 
        open={showGiftPopup} 
        onOpenChange={setShowGiftPopup} 
      />
      
      <ChatAssistantPopup 
        open={showChatPopup} 
        onOpenChange={setShowChatPopup} 
      />
      
      <CreditsPopup 
        open={showCreditsPopup} 
        onOpenChange={setShowCreditsPopup} 
      />
    </div>
  );
}