import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Clock, Book, Apple, Users, MessageCircle, Camera, Eye, CheckCircle, XCircle, Gift, Calendar as CalendarIcon, Info } from "lucide-react";

export interface HistoryItem {
  id: string;
  type: 'library-view' | 'nutrition-update' | 'distribution-edit' | 'chat-query' | 'meal-upload';
  title: string;
  description: string;
  timestamp: Date;
  details?: any;
}

interface MealTrackingData {
  date: string; // YYYY-MM-DD format
  meals: {
    breakfast?: boolean;
    lunch?: boolean;
    dinner?: boolean;
    snack?: boolean;
  };
  completed: boolean;
}

interface VoucherStatus {
  type: '5%' | '7%' | '10%' | null;
  daysCompleted: number;
  requiredDays: number;
  monthsInStreak: number;
}

export function HistorySection() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [mealTracking, setMealTracking] = useState<MealTrackingData[]>([]);

  useEffect(() => {
    // Load history from localStorage
    const savedHistory = localStorage.getItem('userHistory');
    if (savedHistory) {
      const parsedHistory = JSON.parse(savedHistory).map((item: any) => ({
        ...item,
        timestamp: new Date(item.timestamp)
      }));
      setHistory(parsedHistory);
    }

    // Load meal tracking data
    const savedMealTracking = localStorage.getItem('mealTracking');
    if (savedMealTracking) {
      setMealTracking(JSON.parse(savedMealTracking));
    }

    // Listen for meal tracking updates
    const handleStorageChange = () => {
      const updatedMealTracking = localStorage.getItem('mealTracking');
      if (updatedMealTracking) {
        setMealTracking(JSON.parse(updatedMealTracking));
      }
    };

    window.addEventListener('storage', handleStorageChange);
    // Also listen for custom events from meal uploads
    window.addEventListener('mealTrackingUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('mealTrackingUpdated', handleStorageChange);
    };
  }, []);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'library-view':
        return <Eye className="h-4 w-4" />;
      case 'nutrition-update':
        return <Apple className="h-4 w-4" />;
      case 'distribution-edit':
        return <Users className="h-4 w-4" />;
      case 'chat-query':
        return <MessageCircle className="h-4 w-4" />;
      case 'meal-upload':
        return <Camera className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'library-view':
        return 'bg-blue-100 text-blue-700';
      case 'nutrition-update':
        return 'bg-green-100 text-green-700';
      case 'distribution-edit':
        return 'bg-purple-100 text-purple-700';
      case 'chat-query':
        return 'bg-orange-100 text-orange-700';
      case 'meal-upload':
        return 'bg-pink-100 text-pink-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Vừa xong';
    if (diffInMinutes < 60) return `${diffInMinutes} phút trước`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} giờ trước`;
    return `${Math.floor(diffInMinutes / 1440)} ngày trước`;
  };

  const checkDayCompletion = (date: string): boolean => {
    const dayData = mealTracking.find(d => d.date === date);
    if (!dayData) return false;
    
    // Check if all required meals are completed based on user's meal plan
    const savedNutritionData = localStorage.getItem('nutritionData');
    if (savedNutritionData) {
      const nutritionData = JSON.parse(savedNutritionData);
      const requiredMeals = nutritionData.selectedMeals || ['breakfast', 'lunch', 'dinner'];
      return requiredMeals.every((meal: string) => dayData.meals[meal as keyof typeof dayData.meals]);
    }
    
    return dayData.completed;
  };

  const calculateVoucherStatus = (): VoucherStatus => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    // Calculate completed days in different periods
    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).filter(checkDayCompletion).length;

    const last60Days = Array.from({ length: 60 }, (_, i) => {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).filter(checkDayCompletion).length;

    const last90Days = Array.from({ length: 90 }, (_, i) => {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).filter(checkDayCompletion).length;

    if (last90Days >= 70) {
      return { type: '10%', daysCompleted: last90Days, requiredDays: 70, monthsInStreak: 3 };
    } else if (last60Days >= 50) {
      return { type: '7%', daysCompleted: last60Days, requiredDays: 50, monthsInStreak: 2 };
    } else if (last30Days >= 25) {
      return { type: '5%', daysCompleted: last30Days, requiredDays: 25, monthsInStreak: 1 };
    }

    return { type: null, daysCompleted: last30Days, requiredDays: 25, monthsInStreak: 1 };
  };

  const getMonthlyStatus = (month: number): 'achieved' | 'not-achieved' | 'not-participating' => {
    const year = new Date().getFullYear();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const requiredDays = Math.floor(daysInMonth * 0.8); // 80% of days in month
    
    const completedDays = Array.from({ length: daysInMonth }, (_, i) => {
      const date = new Date(year, month, i + 1);
      return date.toISOString().split('T')[0];
    }).filter(checkDayCompletion).length;

    if (completedDays >= requiredDays) return 'achieved';
    if (completedDays > 0) return 'not-achieved';
    return 'not-participating';
  };

  const voucherStatus = calculateVoucherStatus();
  const sortedHistory = [...history].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  const monthNames = [
    'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
    'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Lịch sử hoạt động</h1>
        <p className="text-muted-foreground">
          Theo dõi tất cả hoạt động và tiến độ dinh dưỡng của bạn
        </p>
      </div>

      <Tabs defaultValue="tracking" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="tracking" className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4" />
            Theo dõi dinh dưỡng
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Lịch sử hoạt động
          </TabsTrigger>
        </TabsList>

        <TabsContent value="history" className="space-y-4 mt-6">

          <div className="space-y-4">
            {sortedHistory.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Clock className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-medium text-muted-foreground">Chưa có hoạt động nào</p>
                  <p className="text-sm text-muted-foreground">Hoạt động của bạn sẽ được hiển thị ở đây</p>
                </CardContent>
              </Card>
            ) : (
              sortedHistory.map((item) => (
                <Card key={item.id} className="transition-all hover:shadow-md">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-4">
                      <div className={`p-2 rounded-full ${getActivityColor(item.type)}`}>
                        {getActivityIcon(item.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium text-foreground truncate">{item.title}</h3>
                          <span className="text-xs text-muted-foreground ml-2">
                            {formatTime(item.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                        {item.details && (
                          <div className="mt-2">
                            <Badge variant="outline" className="text-xs">
                              {typeof item.details === 'string' ? item.details : JSON.stringify(item.details)}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="tracking" className="space-y-6 mt-6">
          {/* Voucher Status */}
          {voucherStatus.type && (
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Gift className="h-6 w-6 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-800">
                      Chúc mừng! Bạn đạt voucher {voucherStatus.type}
                    </h3>
                    <p className="text-sm text-green-700">
                      Hoàn thành {voucherStatus.daysCompleted}/{voucherStatus.requiredDays} ngày trong {voucherStatus.monthsInStreak} tháng
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Calendar View */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5" />
                  Lịch theo dõi hàng ngày
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  modifiers={{
                    completed: (date) => checkDayCompletion(date.toISOString().split('T')[0]),
                    notCompleted: (date) => {
                      const dateStr = date.toISOString().split('T')[0];
                      const today = new Date().toISOString().split('T')[0];
                      const dayData = mealTracking.find(d => d.date === dateStr);
                      return dateStr <= today && dayData && !checkDayCompletion(dateStr);
                    }
                  }}
                  modifiersStyles={{
                    completed: { 
                      backgroundColor: 'hsl(142, 76%, 36%)', 
                      color: 'white',
                      borderRadius: '50%',
                      fontWeight: 'bold'
                    },
                    notCompleted: { 
                      backgroundColor: 'hsl(0, 84%, 60%)', 
                      color: 'white',
                      borderRadius: '50%',
                      fontWeight: 'bold'
                    }
                  }}
                  className="rounded-md border pointer-events-auto"
                />
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(142, 76%, 36%)' }}></div>
                    <span>Ngày hoàn thành đủ bữa ăn</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(0, 84%, 60%)' }}></div>
                    <span>Ngày chưa hoàn thành</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded bg-gray-100 border border-gray-300"></div>
                    <span>Ngày chưa có dữ liệu</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Monthly Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Tiến độ theo tháng {new Date().getFullYear()}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  {monthNames.map((month, index) => {
                    const status = getMonthlyStatus(index);
                    return (
                      <div
                        key={month}
                        className={`p-3 rounded-lg border flex items-center justify-between ${
                          status === 'achieved'
                            ? 'bg-green-50 border-green-200'
                            : status === 'not-achieved'
                            ? 'bg-red-50 border-red-200'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <span className="text-sm font-medium">{month}</span>
                        {status === 'achieved' && (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        )}
                        {status === 'not-achieved' && (
                          <XCircle className="h-4 w-4 text-red-600" />
                        )}
                        {status === 'not-participating' && (
                          <div className="h-4 w-4 rounded-full bg-gray-400" />
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Đạt mục tiêu (80% ngày trong tháng)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <XCircle className="h-4 w-4 text-red-600" />
                    <span>Không đạt mục tiêu</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded-full bg-gray-400" />
                    <span>Không tham gia</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Progress Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Thống kê tiến độ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {voucherStatus.daysCompleted}
                  </div>
                  <div className="text-sm text-blue-700">Ngày hoàn thành gần đây</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {Math.round((voucherStatus.daysCompleted / voucherStatus.requiredDays) * 100)}%
                  </div>
                  <div className="text-sm text-green-700">Tiến độ voucher tiếp theo</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {voucherStatus.requiredDays - voucherStatus.daysCompleted}
                  </div>
                  <div className="text-sm text-purple-700">Ngày còn lại để đạt voucher</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Voucher Information Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                Thông tin voucher và cách đạt được
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Loại voucher</TableHead>
                    <TableHead>Yêu cầu</TableHead>
                    <TableHead>Thời gian</TableHead>
                    <TableHead>Ưu đãi</TableHead>
                    <TableHead>Trạng thái</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        Voucher 5%
                      </Badge>
                    </TableCell>
                    <TableCell>25 ngày hoàn thành</TableCell>
                    <TableCell>Trong vòng 1 tháng</TableCell>
                    <TableCell>Giảm 5% gói hiện tại tháng tiếp theo</TableCell>
                    <TableCell>
                      {voucherStatus.daysCompleted >= 25 && voucherStatus.monthsInStreak >= 1 ? (
                        <Badge className="bg-green-100 text-green-700">Đạt được</Badge>
                      ) : (
                        <Badge variant="outline">
                          {25 - Math.min(voucherStatus.daysCompleted, 25)} ngày nữa
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                        Voucher 7%
                      </Badge>
                    </TableCell>
                    <TableCell>50 ngày hoàn thành</TableCell>
                    <TableCell>Trong vòng 2 tháng liên tục</TableCell>
                    <TableCell>Giảm 7% gói hiện tại tháng tiếp theo</TableCell>
                    <TableCell>
                      {voucherStatus.type === '7%' || voucherStatus.type === '10%' ? (
                        <Badge className="bg-green-100 text-green-700">Đạt được</Badge>
                      ) : (
                        <Badge variant="outline">
                          {50 - Math.min(voucherStatus.daysCompleted, 50)} ngày nữa
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                        Voucher 10%
                      </Badge>
                    </TableCell>
                    <TableCell>70 ngày hoàn thành</TableCell>
                    <TableCell>Trong vòng 3 tháng liên tục</TableCell>
                    <TableCell>Giảm 10% gói hiện tại tháng tiếp theo</TableCell>
                    <TableCell>
                      {voucherStatus.type === '10%' ? (
                        <Badge className="bg-green-100 text-green-700">Đạt được</Badge>
                      ) : (
                        <Badge variant="outline">
                          {70 - Math.min(voucherStatus.daysCompleted, 70)} ngày nữa
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Lưu ý:</strong> Để hoàn thành một ngày, bạn cần gửi ảnh phân tích cho tất cả các bữa ăn 
                  đã chọn trong kế hoạch dinh dưỡng của mình. Voucher sẽ được áp dụng tự động cho gói tiếp theo.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Utility function to add history items
export const addHistoryItem = (item: Omit<HistoryItem, 'id' | 'timestamp'>) => {
  const newItem: HistoryItem = {
    ...item,
    id: Date.now().toString(),
    timestamp: new Date(),
  };

  const savedHistory = localStorage.getItem('userHistory');
  const currentHistory: HistoryItem[] = savedHistory ? JSON.parse(savedHistory) : [];
  
  const updatedHistory = [newItem, ...currentHistory].slice(0, 100); // Keep only last 100 items
  localStorage.setItem('userHistory', JSON.stringify(updatedHistory));
};