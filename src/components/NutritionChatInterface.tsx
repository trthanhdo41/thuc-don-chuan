
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Send, Sparkles, Bot, User, Eye, ShoppingCart, Printer, Save, ArrowLeft, ChevronDown } from "lucide-react";
import { addHistoryItem } from "./HistorySection";
import { saveMealPlan } from "./FavoritesSection";
import { SingleDishResult } from "./chat-results/SingleDishResult";
import { DailyMealPlan } from "./chat-results/DailyMealPlan";
import { WeeklyMealPrep } from "./chat-results/WeeklyMealPrep";
import { ShoppingList } from "./chat-results/ShoppingList";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface NutritionResult {
  type: 'single' | 'daily' | 'weekly';
  data: any;
}

interface NutritionChatInterfaceProps {
  initialPrompt?: string;
  onPromptUsed?: () => void;
}

export function NutritionChatInterface({ initialPrompt, onPromptUsed }: NutritionChatInterfaceProps = {}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentResult, setCurrentResult] = useState<NutritionResult | null>(null);
  const [showShoppingList, setShowShoppingList] = useState(false);
  const [selectedUser, setSelectedUser] = useState<string>("");

  // Mock users from distribution page - only users without distribution permission
  const users = [
    { id: "1", name: "tên người dùng", hasDistributionPermission: false },
    { id: "2", name: "Nova", hasDistributionPermission: true }
  ].filter(user => !user.hasDistributionPermission);

  // Handle initial prompt
  useState(() => {
    if (initialPrompt && initialPrompt.trim()) {
      setInputMessage(initialPrompt);
      if (onPromptUsed) {
        onPromptUsed();
      }
    }
  });

  const suggestedQuestions = [
    "Tôi cần thực đơn giảm cân cho 1 tuần",
    "Cách tính BMI và TDEE của tôi là gì?",
    "Thực phẩm nào tốt cho người tập gym?",
    "Tạo món ăn với 500 calories",
    "Thực đơn cho 1 ngày 1800 calories"
  ];

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !selectedUser) {
      if (!selectedUser) {
        toast.error("Vui lòng chọn tài khoản sử dụng trước khi chat");
      }
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    // Track chat query in history
    addHistoryItem({
      type: 'chat-query',
      title: 'Truy vấn chat với trợ lý',
      description: inputMessage.length > 50 ? inputMessage.substring(0, 50) + '...' : inputMessage,
      details: { query: inputMessage }
    });

    // Simulate AI response with different result types
    setTimeout(() => {
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: "Đây là gợi ý dinh dưỡng phù hợp với yêu cầu của bạn:",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);

      // Determine result type based on input
      let resultType: 'single' | 'daily' | 'weekly' = 'single';
      let mockData;

      if (inputMessage.toLowerCase().includes('tuần') || inputMessage.toLowerCase().includes('meal prep')) {
        resultType = 'weekly';
        mockData = generateWeeklyMealPrep();
      } else if (inputMessage.toLowerCase().includes('ngày') || inputMessage.toLowerCase().includes('1800') || inputMessage.toLowerCase().includes('1500')) {
        resultType = 'daily';
        mockData = generateDailyMealPlan();
      } else {
        resultType = 'single';
        mockData = generateSingleDish();
      }

      setCurrentResult({ type: resultType, data: mockData });
      setIsLoading(false);
    }, 2000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  const handlePrintMenu = () => {
    window.print();
  };

  const handleSaveMenu = () => {
    if (currentResult) {
      const planName = currentResult.type === 'single' 
        ? currentResult.data.name 
        : currentResult.type === 'daily' 
        ? 'Thực đơn ngày'
        : 'Meal prep tuần';
      
      // Save to favorites
      saveMealPlan({
        name: planName,
        type: currentResult.type,
        data: currentResult.data
      });
      
      // Track in history
      addHistoryItem({
        type: 'chat-query',
        title: 'Đã lưu thực đơn',
        description: `Đã lưu "${planName}" vào danh sách yêu thích`,
        details: { planName, planType: currentResult.type }
      });
      
      localStorage.setItem('savedMenu', JSON.stringify(currentResult));
      toast.success("Thực đơn đã được lưu thành công!");
    }
  };

  const generateSingleDish = () => ({
    name: "Yến mạch với trái cây",
    image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
    calories: 320,
    macros: {
      carbs: 45,
      protein: 12,
      fat: 8,
      fiber: 6
    },
    ingredients: [
      { name: "Yến mạch", amount: 50, unit: "g" },
      { name: "Chuối", amount: 100, unit: "g" },
      { name: "Sữa tươi", amount: 200, unit: "ml" },
      { name: "Mật ong", amount: 15, unit: "g" }
    ]
  });

  const generateDailyMealPlan = () => ({
    totalCalories: 1800,
    totalMacros: {
      carbs: 225,
      protein: 135,
      fat: 60,
      fiber: 30
    },
    meals: [
      {
        mealType: "Sáng",
        name: "Yến mạch với trái cây",
        image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
        calories: 320,
        macros: { carbs: 45, protein: 12, fat: 8, fiber: 6 },
        ingredients: [
          { name: "Yến mạch", amount: 50, unit: "g" },
          { name: "Chuối", amount: 100, unit: "g" }
        ]
      },
      {
        mealType: "Trưa",
        name: "Cơm gà luộc rau xanh",
        image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
        calories: 480,
        macros: { carbs: 52, protein: 35, fat: 15, fiber: 5 },
        ingredients: [
          { name: "Gạo", amount: 80, unit: "g" },
          { name: "Thịt gà", amount: 120, unit: "g" }
        ]
      },
      {
        mealType: "Chiều",
        name: "Sữa chua hạt óc chó",
        image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
        calories: 180,
        macros: { carbs: 12, protein: 8, fat: 12, fiber: 3 },
        ingredients: [
          { name: "Sữa chua", amount: 150, unit: "g" },
          { name: "Hạt óc chó", amount: 20, unit: "g" }
        ]
      },
      {
        mealType: "Tối",
        name: "Cá thu nướng salad",
        image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
        calories: 820,
        macros: { carbs: 116, protein: 80, fat: 25, fiber: 16 },
        ingredients: [
          { name: "Cá thu", amount: 150, unit: "g" },
          { name: "Rau xà lách", amount: 100, unit: "g" }
        ]
      }
    ]
  });

  const generateWeeklyMealPrep = () => ({
    totalCaloriesPerDay: 1800,
    dailyMacros: {
      carbs: 225,
      protein: 135,
      fat: 60,
      fiber: 30
    },
    weeklyPlan: [
      {
        day: "Thứ 2",
        meals: [
          {
            mealType: "Sáng",
            name: "Yến mạch với trái cây",
            image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
            calories: 320,
            macros: { carbs: 45, protein: 12, fat: 8, fiber: 6 }
          },
          {
            mealType: "Trưa", 
            name: "Cơm gà luộc rau xanh",
            image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
            calories: 480,
            macros: { carbs: 52, protein: 35, fat: 15, fiber: 5 }
          },
          {
            mealType: "Tối",
            name: "Cá thu nướng salad", 
            image: "/lovable-uploads/3fb7832a-cb6f-470d-8dae-4b0a44d6da03.png",
            calories: 1000,
            macros: { carbs: 128, protein: 88, fat: 37, fiber: 19 }
          }
        ]
      }
      // Add more days...
    ]
  });

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Chat Panel */}
      <div className="w-1/3 border-r border-border flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-border bg-card">
          <div className="flex items-center gap-2 mb-2">
            <Bot className="h-5 w-5 text-primary" />
            <h2 className="font-semibold">MealPlan VN Assistant</h2>
          </div>
          <p className="text-sm text-muted-foreground">Trợ lý dinh dưỡng thông minh</p>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground">
              <Bot className="h-12 w-12 mx-auto mb-2 text-primary" />
              <p className="mb-4">Xin chào! Tôi là trợ lý dinh dưỡng của MealPlan VN. Tôi có thể giúp bạn:</p>
              <ul className="text-sm space-y-1 mb-4">
                <li>• Tư vấn món ăn phù hợp</li>
                <li>• Lập thực đơn cho 1 ngày</li>
                <li>• Lập meal prep cho 1 tuần</li>
              </ul>
              <p className="text-sm">Bạn muốn tôi giúp gì hôm nay?</p>
            </div>
          )}

          {messages.map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.type === 'user' ? 'bg-primary' : 'bg-muted'
              }`}>
                {message.type === 'user' ? (
                  <User className="h-4 w-4 text-primary-foreground" />
                ) : (
                  <Bot className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
              <div className={`flex-1 max-w-[80%] ${message.type === 'user' ? 'text-right' : ''}`}>
                <div className={`p-3 rounded-lg ${
                  message.type === 'user' 
                    ? 'bg-primary text-primary-foreground ml-auto' 
                    : 'bg-muted'
                }`}>
                  <p className="text-sm">{message.content}</p>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <Bot className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <div className="bg-muted p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                    <span className="text-sm">Đang tư vấn...</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Suggested Questions */}
        {messages.length === 0 && (
          <div className="p-4 border-t border-border">
            <p className="text-sm font-medium mb-2">Câu hỏi gợi ý:</p>
            <div className="space-y-2">
              {suggestedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-xs h-auto py-2 px-3"
                  onClick={() => handleSuggestionClick(question)}
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Nhập yêu cầu của bạn..."
              className="min-h-[40px] max-h-[120px]"
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
            />
            <Button 
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading || !selectedUser}
              size="icon"
              className="h-10 w-10"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Right Results Panel */}
      <div className="flex-1 flex flex-col">
        {/* Results Header */}
        <div className="p-4 border-b border-border bg-card flex items-center justify-between">
          <Select value={selectedUser} onValueChange={setSelectedUser}>
            <SelectTrigger className="w-[280px]">
              <SelectValue placeholder="Tài khoản sử dụng: Chọn người dùng" />
            </SelectTrigger>
            <SelectContent>
              {users.map((user) => (
                <SelectItem key={user.id} value={user.id}>
                  Tài khoản sử dụng: {user.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {currentResult && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSaveMenu}
                className="bg-green-50 hover:bg-green-100 text-green-700 border-green-200"
              >
                <Save className="h-4 w-4 mr-1" />
                Lưu thực đơn
              </Button>
            </div>
          )}
        </div>

        {/* Results Content */}
        <div className="flex-1 p-4 overflow-y-auto">
          {!currentResult ? (
            <div className="h-full flex items-center justify-center text-center text-muted-foreground">
              <div>
                <Sparkles className="h-16 w-16 mx-auto mb-4 text-primary opacity-50" />
                <p className="text-lg mb-2">Chưa có kết quả</p>
                <p>Hãy bắt đầu trò chuyện để nhận tư vấn dinh dưỡng</p>
              </div>
            </div>
          ) : showShoppingList ? (
            <ShoppingList 
              data={currentResult.data}
              type={currentResult.type}
              onBack={() => setShowShoppingList(false)}
              onPrint={handlePrintMenu}
            />
          ) : (
            <div className="space-y-4">
              {currentResult.type === 'single' && (
                <SingleDishResult 
                  data={currentResult.data}
                  onShowShoppingList={() => setShowShoppingList(true)}
                />
              )}
              
              {currentResult.type === 'daily' && (
                <DailyMealPlan 
                  data={currentResult.data}
                  onShowShoppingList={() => setShowShoppingList(true)}
                />
              )}
              
              {currentResult.type === 'weekly' && (
                <WeeklyMealPrep 
                  data={currentResult.data}
                  onShowShoppingList={() => setShowShoppingList(true)}
                />
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-border print:hidden">
                <Button
                  variant="outline"
                  onClick={() => setShowShoppingList(true)}
                  className="flex items-center gap-2"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Danh sách thực phẩm
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSaveMenu}
                    className="bg-green-50 hover:bg-green-100 text-green-700 border-green-200"
                  >
                    <Save className="h-4 w-4 mr-1" />
                    Lưu thực đơn
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
