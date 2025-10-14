import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { Slider } from "@/components/ui/slider";

interface CreditOption {
  credits: number;
  monthlyPrice: number;
  yearlyPrice: number | null;
  people?: number;
  savingsAmount?: number;
}

const planMeCredits: CreditOption[] = [
  { credits: 60, monthlyPrice: 189000, yearlyPrice: 1440000, people: 1, savingsAmount: 828000 },
  { credits: 150, monthlyPrice: 495000, yearlyPrice: 3600000, people: 1, savingsAmount: 2340000 },
];

const planTogetherCredits: CreditOption[] = [
  { credits: 180, monthlyPrice: 621000, yearlyPrice: 4320000, people: 2, savingsAmount: 3132000 },
  { credits: 270, monthlyPrice: 855000, yearlyPrice: 6120000, people: 3, savingsAmount: 4590000 },
  { credits: 450, monthlyPrice: 1282500, yearlyPrice: 9720000, people: 5, savingsAmount: 6948000 },
  { credits: 900, monthlyPrice: 2025000, yearlyPrice: 21600000, people: 10, savingsAmount: 9936000 },
  { credits: 1350, monthlyPrice: 2925000, yearlyPrice: 32400000, people: 15, savingsAmount: 11124000 },
  { credits: 1800, monthlyPrice: 3825000, yearlyPrice: 43200000, people: 20, savingsAmount: 11880000 },
  { credits: 2700, monthlyPrice: 7200000, yearlyPrice: null, people: 30, savingsAmount: 0 },
  { credits: 4500, monthlyPrice: 18000000, yearlyPrice: null, people: 50, savingsAmount: 0 },
];

const LIBRARY_MONTHLY_PRICE = 50000;
const LIBRARY_YEARLY_PRICE = 600000;

// All credit options for slider
const allCreditOptions = [
  { value: 0, credits: 0, type: 'library', label: 'Library', people: 1, monthlyPrice: LIBRARY_MONTHLY_PRICE, yearlyPrice: LIBRARY_YEARLY_PRICE, savingsAmount: (LIBRARY_MONTHLY_PRICE * 12) - LIBRARY_YEARLY_PRICE },
  { value: 1, credits: 60, type: 'planMe', label: 'Plan Me', people: 1, monthlyPrice: 189000, yearlyPrice: 1440000, savingsAmount: 828000 },
  { value: 2, credits: 150, type: 'planMe', label: 'Plan Me', people: 1, monthlyPrice: 495000, yearlyPrice: 3600000, savingsAmount: 2340000 },
  { value: 3, credits: 180, type: 'planTogether', label: 'Plan Together', people: 2, monthlyPrice: 621000, yearlyPrice: 4320000, savingsAmount: 3132000 },
  { value: 4, credits: 270, type: 'planTogether', label: 'Plan Together', people: 3, monthlyPrice: 855000, yearlyPrice: 6120000, savingsAmount: 4590000 },
  { value: 5, credits: 450, type: 'planTogether', label: 'Plan Together', people: 5, monthlyPrice: 1282500, yearlyPrice: 9720000, savingsAmount: 6948000 },
  { value: 6, credits: 900, type: 'planTogether', label: 'Plan Together', people: 10, monthlyPrice: 2025000, yearlyPrice: 21600000, savingsAmount: 9936000 },
  { value: 7, credits: 1350, type: 'planTogether', label: 'Plan Together', people: 15, monthlyPrice: 2925000, yearlyPrice: 32400000, savingsAmount: 11124000 },
  { value: 8, credits: 1800, type: 'planTogether', label: 'Plan Together', people: 20, monthlyPrice: 3825000, yearlyPrice: 43200000, savingsAmount: 11880000 },
  { value: 9, credits: 2700, type: 'planTogether', label: 'Plan Together', people: 30, monthlyPrice: 7200000, yearlyPrice: null, savingsAmount: 0 },
  { value: 10, credits: 4500, type: 'planTogether', label: 'Plan Together', people: 50, monthlyPrice: 18000000, yearlyPrice: null, savingsAmount: 0 },
  { value: 11, credits: 0, type: 'custom', label: 'Hệ thống tùy chỉnh', people: 0, monthlyPrice: 0, yearlyPrice: null, savingsAmount: 0 },
];

export function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");
  const [sliderValue, setSliderValue] = useState(2); // Default to 150 credits

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
  };

  const formatSavings = (savingsAmount: number) => {
    return new Intl.NumberFormat('vi-VN').format(savingsAmount) + 'đ';
  };

  const getUsagePerMonth = (credits: number, isYearly: boolean) => {
    const multiplier = isYearly ? 1.5 : 1;
    return Math.round(credits * multiplier);
  };

  const selectedOption = allCreditOptions[sliderValue];
  const currentPrice = billingPeriod === "monthly" ? selectedOption.monthlyPrice : (selectedOption.yearlyPrice || selectedOption.monthlyPrice);
  const currentSavings = selectedOption.savingsAmount || 0;
  const savingsPercentage = selectedOption.yearlyPrice 
    ? Math.round(((selectedOption.monthlyPrice * 12 - selectedOption.yearlyPrice) / (selectedOption.monthlyPrice * 12)) * 100)
    : 0;

  const features = [
    "Kho món ăn độc quyền",
    "chỉnh Calo thủ công", 
    "chỉnh khẩu phần thủ công",
    "Hướng dẫn nấu ăn",
    "Tính TDEE, Body Fat",
    "Tính calo cần tiêu thụ", 
    "Chia calo cho các bữa ăn",
    "Hạn mức chat"
  ];

  const libraryYearlySavings = (LIBRARY_MONTHLY_PRICE * 12) - LIBRARY_YEARLY_PRICE;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-foreground">Bảng Giá Dịch Vụ</h1>
        <p className="text-muted-foreground">
          Lên thực đơn chuẩn chuyên gia, đơn giản - Nấu ăn đủ chất.<br />
          Miễn phí trải nghiệm, nâng cấp linh hoạt.
        </p>
        
        {/* Billing Period Toggle */}
        <div className="flex justify-center items-center gap-4">
          <div className="bg-muted p-1 rounded-lg flex">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                billingPeriod === "monthly" 
                  ? "bg-background text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Theo tháng
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                billingPeriod === "yearly" 
                  ? "bg-primary text-primary-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Theo năm
            </button>
          </div>
          {billingPeriod === "yearly" && savingsPercentage > 0 && (
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              Tiết kiệm {savingsPercentage}%
            </Badge>
          )}
        </div>
      </div>

      {/* Slider Section */}
      <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-xl border border-primary/20">
        <div className="max-w-4xl mx-auto space-y-6">
          <p className="text-center text-lg">
            {selectedOption.type === 'custom' ? (
              <>
                Tôi cần <span className="font-bold text-primary text-xl">Hệ thống tùy chỉnh</span> cho doanh nghiệp
              </>
            ) : (
              <>
                Tôi cần <span className="font-bold text-primary text-xl">{selectedOption.credits || "0"} credits</span>/tháng 
                {selectedOption.credits > 0 && selectedOption.type !== 'library' && (
                  <>
                    {" "}cho gói <span className="font-bold text-primary">{selectedOption.label}</span>, 
                    phân bổ cho <span className="font-bold text-primary">{selectedOption.people}</span> người dùng
                  </>
                )}
                {selectedOption.type === 'library' && (
                  <> cho gói <span className="font-bold text-primary">Library</span></>
                )}
              </>
            )}
          </p>
          
          <div className="space-y-4">
            <Slider
              value={[sliderValue]}
              onValueChange={(value) => setSliderValue(value[0])}
              max={11}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground px-1">
              <span>Library</span>
              <span>60</span>
              <span>150</span>
              <span>180</span>
              <span>270</span>
              <span>450</span>
              <span>900</span>
              <span>1350</span>
              <span>1800</span>
              <span>2700</span>
              <span>4500</span>
              <span>Tùy chỉnh</span>
            </div>
          </div>

          <div className="text-center pt-2">
            {selectedOption.type === 'custom' ? (
              <div className="text-xl font-medium text-primary">
                Vui lòng liên hệ để được tư vấn
              </div>
            ) : (
              <>
                <div className="text-3xl font-bold text-foreground">
                  {formatPrice(currentPrice)}
                  <span className="text-lg font-normal text-muted-foreground">
                    /{billingPeriod === "monthly" ? "tháng" : "năm"}
                  </span>
                </div>
                {billingPeriod === "yearly" && selectedOption.yearlyPrice && currentSavings > 0 && (
                  <div className="text-sm text-primary font-medium mt-2">
                    Tiết kiệm {formatSavings(currentSavings)} so với gói tháng
                  </div>
                )}
                {billingPeriod === "yearly" && !selectedOption.yearlyPrice && selectedOption.credits > 0 && (
                  <div className="text-sm text-muted-foreground mt-2">
                    Không có gói năm
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Free Plan */}
        <Card className="relative">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold">Free</h3>
                <p className="text-sm text-muted-foreground">Dùng thử cơ bản</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Người mới bắt đầu muốn trải nghiệm thử hệ thống Meal Plan mà không cần trả phí
                </p>
              </div>
              
              <div className="text-center py-4">
                <div className="text-2xl font-bold">Miễn phí trọn đời</div>
              </div>
              
              <Button className="w-full bg-muted hover:bg-muted/80 text-muted-foreground">
                Đăng ký miễn phí
              </Button>
              
              <div className="space-y-2 text-sm">
                <p className="font-medium">4 lần/tháng (quyền dùng thử miễn phí)</p>
                <div className="space-y-1">
                  <p className="font-medium">Dành cho mọi người</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Truy cập kho món ăn miễn phí (không bao gồm món độc quyền)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Chỉnh calo thủ công</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Chỉnh khẩu phần thủ công</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Hướng dẫn nấu ăn</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Tính TDEE, Body Fat</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Tính calo cần tiêu thụ</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Chia calo cho các bữa ăn</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <p className="font-medium">4 lần/tháng (quyền dùng thử miễn phí)</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Lên thực đơn bằng câu lệnh</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Liên kết với chỉ số cơ thể</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Library Plan */}
        <Card className={`relative ${
          selectedOption.type === 'library' 
            ? 'bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 animate-pulse' 
            : ''
        }`}>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold">Library</h3>
                <p className="text-sm text-muted-foreground">Gói Công Thức</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Người dùng chỉ cần kho công thức phong phú, có thể tự tính calo và không cần hỗ trợ AI thường xuyên.
                </p>
              </div>
              
              <div className="text-center py-4 min-h-[100px] flex flex-col justify-center">
                {selectedOption.type === 'library' ? (
                  <>
                    <div className="text-2xl font-bold">
                      {formatPrice(billingPeriod === "monthly" ? LIBRARY_MONTHLY_PRICE : LIBRARY_YEARLY_PRICE)} 
                      <span className="text-sm font-normal">/{billingPeriod === "monthly" ? "tháng" : "năm"}</span>
                    </div>
                    {billingPeriod === "yearly" && (
                      <div className="text-sm text-primary mt-2">Tiết kiệm {formatSavings(libraryYearlySavings)}</div>
                    )}
                  </>
                ) : (
                  <div className="text-sm text-muted-foreground">
                    Vui lòng chọn gói Library trên thanh trượt
                  </div>
                )}
              </div>
              
              <Button className={`w-full ${
                selectedOption.type === 'library'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                  : 'bg-primary hover:bg-primary/90'
              }`}>
                Tham gia Plan Library
              </Button>
              
              <div className="space-y-2 text-sm">
                <p className="font-medium">Được hưởng hạn mức của trạng thái Free</p>
                <div className="space-y-1">
                  <p className="font-medium">Dành cho mọi người</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Truy cập toàn bộ kho món ăn độc quyền</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Plan Me */}
        <Card className={`relative border-primary border-2 shadow-lg ${
          selectedOption.type === 'planMe' 
            ? 'bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 animate-pulse' 
            : ''
        }`}>
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <Badge className="bg-primary text-primary-foreground">Gói Chat Cá Nhân</Badge>
          </div>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold">Plan Me</h3>
                <p className="text-sm text-muted-foreground">Gói Chat Cá Nhân</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Người dùng muốn xây dựng thực đơn cá nhân hoá theo cơ thể, mục tiêu và bệnh lý. Có trợ lý AI đồng hành mỗi ngày.
                </p>
              </div>
              
              <div className="text-center py-4 min-h-[100px] flex flex-col justify-center">
                {selectedOption.type === 'planMe' ? (
                  <>
                    <div className="text-2xl font-bold">
                      {formatPrice(currentPrice)} 
                      <span className="text-sm font-normal">/{billingPeriod === "monthly" ? "tháng" : "năm"}</span>
                    </div>
                    {billingPeriod === "yearly" && currentSavings > 0 && (
                      <div className="text-sm text-primary mt-2">
                        Tiết kiệm {formatSavings(currentSavings)}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-sm text-muted-foreground">
                    Vui lòng chọn gói Plan Me trên thanh trượt
                  </div>
                )}
              </div>
              
              <Button className={`w-full ${
                selectedOption.type === 'planMe'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                  : 'bg-primary hover:bg-primary/90'
              }`}>
                Tham gia Plan Me
              </Button>
              
              <div className="space-y-2 text-sm">
                {selectedOption.type === 'planMe' && (
                  <p className="font-medium">{getUsagePerMonth(selectedOption.credits, billingPeriod === "yearly")} lượt/tháng</p>
                )}
                <div className="space-y-1">
                  <p className="font-medium">Dành cho mọi người</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Lên thực đơn cả ngày</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Lên thực đơn meal prep 1 tuần</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Món ăn phù hợp với bệnh lý</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Theo dõi theo Macro</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Lựa chọn theo mục tiêu cân nặng</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Gợi ý món theo thực phẩm sẵn có</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <p className="font-medium">Được hưởng hạn mức của trạng thái Free</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Lên danh sách đi chợ</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>In danh sách (PDF/máy in)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Lưu thực đơn yêu thích</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Hướng dẫn nấu ăn mở rộng</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Plan Together */}
        <Card className={`relative ${
          selectedOption.type === 'planTogether' || selectedOption.type === 'custom'
            ? 'bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 animate-pulse' 
            : ''
        }`}>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold">Plan Together</h3>
                <p className="text-sm text-muted-foreground">Kinh Doanh</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Huấn luyện viên, PT hoặc doanh nghiệp cần hỗ trợ nhiều khách hàng đồng thời, có chức năng quản lý nhóm và phân phối trợ lý.
                </p>
              </div>
              
              <div className="text-center py-4 min-h-[100px] flex flex-col justify-center">
                {selectedOption.type === 'planTogether' ? (
                  <>
                    <div className="text-2xl font-bold">
                      {formatPrice(currentPrice)} 
                      <span className="text-sm font-normal">/{billingPeriod === "monthly" ? "tháng" : "năm"}</span>
                    </div>
                    {billingPeriod === "yearly" && selectedOption.yearlyPrice && currentSavings > 0 && (
                      <div className="text-sm text-primary mt-2">
                        Tiết kiệm {formatSavings(currentSavings)}
                      </div>
                    )}
                    {billingPeriod === "yearly" && !selectedOption.yearlyPrice && (
                      <div className="text-sm text-muted-foreground mt-2">
                        Không có gói năm
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-sm text-muted-foreground">
                    Vui lòng chọn gói Plan Together trên thanh trượt
                  </div>
                )}
              </div>
              
              <Button 
                className={`w-full ${
                  selectedOption.type === 'custom' 
                    ? 'bg-gradient-to-r from-primary via-purple-500 to-pink-500 hover:from-primary/90 hover:via-purple-500/90 hover:to-pink-500/90 animate-pulse' 
                    : selectedOption.type === 'planTogether'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                    : 'bg-primary hover:bg-primary/90'
                }`}
              >
                {selectedOption.type === 'custom' ? 'Hotline: 1900-XXXX' : 'Tham gia Plan Me'}
              </Button>
              
              <div className="space-y-2 text-sm">
                {selectedOption.type === 'planTogether' && (
                  <p className="font-medium">{getUsagePerMonth(selectedOption.credits, billingPeriod === "yearly")} lượt/tháng cho {selectedOption.people} người</p>
                )}
                <div className="space-y-1">
                  <p className="font-medium">Dành cho mọi người</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>5 tài khoản quản lý</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Phân phối 5 Trợ lý AI đến từng người dùng</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Có bảng quản lý người dùng</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-primary" />
                      <span>Tự động chèn avatar và nhãn hiệu thương hiệu vào mỗi cuộc chat AI</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feature Comparison Table */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-center mb-8">Bảng So Sánh Chức Năng</h2>
        
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr>
                    <th className="text-left p-4 font-semibold bg-muted">THỨC HIỆN</th>
                    <th className="text-center p-4 font-semibold">
                      <div>Meal Plan Free</div>
                      <div className="text-sm font-normal text-muted-foreground">Dùng thử</div>
                      <div className="text-lg font-bold mt-2">0đ</div>
                      <Button size="sm" className="mt-2 bg-primary">Tham gia Plan Free</Button>
                    </th>
                    <th className="text-center p-4 font-semibold">
                      <div>Meal Plan Library</div>
                      <div className="text-sm font-normal text-muted-foreground">Gói công thức</div>
                      <div className="text-lg font-bold mt-2">
                        {formatPrice(billingPeriod === "monthly" ? LIBRARY_MONTHLY_PRICE : LIBRARY_YEARLY_PRICE)}
                      </div>
                      <Button size="sm" className="mt-2 bg-primary">Tham gia Plan Library</Button>
                    </th>
                    <th className="text-center p-4 font-semibold">
                      <div>Meal Plan Me</div>
                      <div className="text-sm font-normal text-muted-foreground">Chat cá nhân</div>
                      <div className="text-lg font-bold mt-2">
                        {selectedOption.type === 'planMe' 
                          ? formatPrice(currentPrice)
                          : formatPrice(planMeCredits[0].monthlyPrice)
                        }
                      </div>
                      <Button size="sm" className="mt-2 bg-primary">Tham gia Plan Me</Button>
                    </th>
                    <th className="text-center p-4 font-semibold">
                      <div>Meal Plan Together</div>
                      <div className="text-sm font-normal text-muted-foreground">Kinh Doanh</div>
                      <div className="text-lg font-bold mt-2">
                        {selectedOption.type === 'planTogether' 
                          ? formatPrice(currentPrice)
                          : formatPrice(planTogetherCredits[0].monthlyPrice)
                        }
                      </div>
                      <Button size="sm" className="mt-2 bg-primary">Liên Hệ</Button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b bg-muted/30">
                    <td className="p-4 font-semibold">Thư viện món ăn</td>
                    <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                    <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                    <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                    <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                  </tr>
                  {features.map((feature, index) => (
                    <tr key={feature} className={`border-b ${index % 2 === 0 ? 'bg-background' : 'bg-muted/30'}`}>
                      <td className="p-4">{feature}</td>
                      <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                      <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                      <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                      <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                    </tr>
                  ))}
                  <tr className="border-b bg-muted/30">
                    <td className="p-4 font-semibold">Chat với trợ lý AI</td>
                    <td className="text-center p-4"></td>
                    <td className="text-center p-4"></td>
                    <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                    <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4">Hạn mức chat</td>
                    <td className="text-center p-4 text-sm">4 lần/tháng</td>
                    <td className="text-center p-4 text-sm">4 lần/tháng</td>
                    <td className="text-center p-4 text-sm">
                      {selectedOption.type === 'planMe' 
                        ? `${getUsagePerMonth(selectedOption.credits, billingPeriod === "yearly")} lượt/tháng`
                        : `${getUsagePerMonth(planMeCredits[0].credits, billingPeriod === "yearly")} lượt/tháng`
                      }
                    </td>
                    <td className="text-center p-4 text-sm">
                      {selectedOption.type === 'planTogether' 
                        ? `${getUsagePerMonth(selectedOption.credits, billingPeriod === "yearly")} lượt/tháng`
                        : `${getUsagePerMonth(planTogetherCredits[0].credits, billingPeriod === "yearly")} lượt/tháng`
                      }
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}