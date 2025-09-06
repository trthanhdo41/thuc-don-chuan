import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { 
  Search, 
  Camera, 
  Calculator, 
  Star, 
  Play, 
  Zap, 
  Target, 
  Users, 
  TrendingUp,
  CheckCircle,
  XCircle,
  ArrowRight,
  Mail
} from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState("Kho công thức");
  const [isTyping, setIsTyping] = useState(false);

  // Typing animation for hero section
  useEffect(() => {
    const texts = ["Kho công thức", "Trợ lý AI"];
    let currentIndex = 0;
    
    const typeText = async (text: string) => {
      setIsTyping(true);
      setTypedText("");
      
      for (let i = 0; i <= text.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 100));
        setTypedText(text.slice(0, i));
      }
      
      setIsTyping(false);
      await new Promise(resolve => setTimeout(resolve, 2000));
    };

    const cycle = async () => {
      while (true) {
        await typeText(texts[currentIndex]);
        currentIndex = (currentIndex + 1) % texts.length;
      }
    };

    cycle();
  }, []);

  const testimonials = [
    { name: "Nguyễn Văn A", text: "MealPlan giúp tôi giảm 5kg trong 2 tháng!", avatar: "👨" },
    { name: "Trần Thị B", text: "Trợ lý AI rất thông minh và hữu ích", avatar: "👩" },
    { name: "Lê Minh C", text: "Thực đơn đa dạng, phù hợp với người Việt", avatar: "👨" },
    { name: "Hoàng Thị D", text: "Interface dễ sử dụng, tính năng tuyệt vời", avatar: "👩" },
    { name: "Phạm Văn E", text: "Tiết kiệm thời gian tính toán calo", avatar: "👨" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/10 to-secondary/5">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-primary">MealPlan.vn</div>
            
            <nav className="hidden md:flex items-center space-x-8 bg-secondary/50 rounded-full px-6 py-2">
              <a href="#features" className="text-foreground hover:text-primary transition-colors">Tính năng</a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors">Giới thiệu</a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">Liên hệ</a>
            </nav>

            <div className="flex items-center space-x-4">
              <Button variant="outline">Demo</Button>
              <Button onClick={() => navigate("/dashboard")} className="bg-orange-500 hover:bg-orange-600 text-white">
                Đăng ký miễn phí
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <Badge variant="secondary" className="px-4 py-2 text-sm">
            Giới thiệu Meal Plan VN
          </Badge>
          
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-bold">
              <span className="text-primary">{typedText}</span>
              {isTyping && <span className="animate-pulse">|</span>}
            </h1>
            <h2 className="text-6xl md:text-7xl font-bold text-foreground">
              Lên thực đơn nhiều bữa cho chính bạn chưa bao giờ dễ đến thế!
            </h2>
          </div>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Tự động tính calo, chọn lọc thực phẩm, lên bữa ăn theo cách của bạn
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <Input
                placeholder="Yêu cầu thực đơn: Ví dụ: Thực đơn 2000 calo cho người tập gym, không gluten"
                className="h-16 text-lg pl-6 pr-16 rounded-2xl border-2"
              />
              <Button 
                size="icon" 
                className="absolute right-2 top-2 h-12 w-12 rounded-xl"
              >
                <Search className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <Button variant="outline" className="gap-2">
                <Camera className="h-4 w-4" />
                Kiểm tra calo bằng hình ảnh
              </Button>
              <Button variant="outline" className="gap-2">
                <Zap className="h-4 w-4" />
                AI lên thực đơn theo calo
              </Button>
              <Button variant="outline" className="gap-2">
                <Calculator className="h-4 w-4" />
                Tính calo miễn phí
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 pt-8">
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center">
                  👤
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <span className="font-semibold">1245+</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-muted-foreground">Thành viên đánh giá</span>
            </div>
          </div>
        </div>
      </section>

      {/* Video Demo Section */}
      <section className="py-20 px-6 bg-background/50">
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold">Lộ trình Lập kế hoạch dinh dưỡng</h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            Với Trợ lý AI tích hợp, bạn có thể lên thực đơn theo calo, chọn món Việt hợp khẩu vị và cả nhận hóa khẩu phần chỉ với một câu lệnh. Không cần ghi chép hay tính toán.
          </p>
          
          <div className="max-w-4xl mx-auto">
            <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
              <Button size="lg" className="gap-2">
                <Play className="h-6 w-6" />
                Xem Video Demo
              </Button>
            </div>
            <Button className="mt-6 bg-orange-500 hover:bg-orange-600">
              Dùng miễn phí
            </Button>
          </div>
        </div>
      </section>

      {/* Visual Platform Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary">Nền tảng lập kế hoạch bữa ăn trực quan</Badge>
              <h2 className="text-4xl font-bold">Calo được bám sát theo chỉ số cơ thể của bạn</h2>
              <p className="text-lg text-muted-foreground">
                Cho phép cá nhân và huấn luyện viên nhanh chóng phát triển thực đơn theo calo mà không phải lo lắng về dinh dưỡng. Từ tính TDEE, BMI đến lên thực đơn tuần.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                  <span>Kết nối với dữ liệu cơ thể để tính calo tự động</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                  <span>Tùy chỉnh hệ thống thiết kế, thêm API dinh dưỡng</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                  <span>Mã nguồn mở (hơn +50 món ăn) để tùy chỉnh thực đơn phù hợp bệnh lý</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <Target className="h-16 w-16 text-primary mx-auto mb-4" />
                <p className="text-muted-foreground">Screenshot công cụ tính calo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="features" className="py-20 px-6 bg-background/50">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          <div>
            <h2 className="text-4xl font-bold mb-4">Giải pháp cho mọi nhu cầu</h2>
            <p className="text-lg text-muted-foreground">
              Dù bạn là cá nhân muốn cải thiện sức khỏe hay doanh nghiệp muốn mở rộng quy mô
            </p>
          </div>

          <Tabs defaultValue="usecase" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="usecase">Theo trường hợp</TabsTrigger>
              <TabsTrigger value="industry">Theo ngành nghề</TabsTrigger>
              <TabsTrigger value="scale">Theo quy mô</TabsTrigger>
            </TabsList>
            
            <TabsContent value="usecase" className="space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">Giảm mỡ</h3>
                  <p className="text-sm text-muted-foreground">Thực đơn deficit calo khoa học</p>
                </Card>
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">Tăng cơ</h3>
                  <p className="text-sm text-muted-foreground">Protein cao, carb phù hợp</p>
                </Card>
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">Tạo thu nhập tự động</h3>
                  <p className="text-sm text-muted-foreground">Kinh doanh với AI dinh dưỡng</p>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="industry" className="space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">Phòng gym</h3>
                  <p className="text-sm text-muted-foreground">Hỗ trợ HLV tư vấn dinh dưỡng</p>
                </Card>
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">Doanh nghiệp tư vấn</h3>
                  <p className="text-sm text-muted-foreground">Mở rộng dịch vụ với AI</p>
                </Card>
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">HLV & PT online</h3>
                  <p className="text-sm text-muted-foreground">Tự động hóa quy trình</p>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="scale" className="space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">Giảm 50% chi phí nhân sự</h3>
                  <p className="text-sm text-muted-foreground">AI thay thế công việc thủ công</p>
                </Card>
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">Tiết kiệm 80% hạ tầng</h3>
                  <p className="text-sm text-muted-foreground">Cloud-based, không cần đầu tư</p>
                </Card>
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">Ra mắt nhanh gấp 3x</h3>
                  <p className="text-sm text-muted-foreground">Template sẵn có, setup nhanh</p>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          <Button className="bg-orange-500 hover:bg-orange-600">
            Chọn giải pháp phù hợp
          </Button>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Khách hàng nói gì về MealPlan.vn</h2>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 animate-slide-in-right">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="min-w-80 p-6">
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{testimonial.avatar}</span>
                      <span className="font-medium">{testimonial.name}</span>
                    </div>
                    <p className="text-muted-foreground">{testimonial.text}</p>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 px-6 bg-background/50">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          <div>
            <Badge variant="secondary" className="mb-4">Khám phá tiềm năng mới</Badge>
            <h2 className="text-4xl font-bold mb-4">Vượt xa các công cụ dinh dưỡng thông thường</h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              Dừng lại việc sử dụng các giải pháp chung chung. MealPlan.vn mang đến dữ liệu dinh dưỡng cá nhân hóa và công thức độc quyền, giúp bạn tối ưu hóa sức khỏe mà đối thủ không thể cạnh tranh.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 border-red-200">
              <h3 className="text-xl font-semibold mb-4 text-red-600 flex items-center gap-2">
                <XCircle className="h-5 w-5" />
                Thách thức hiện tại
              </h3>
              <div className="space-y-3 text-left">
                <div className="flex items-start gap-2">
                  <span className="text-red-500">❌</span>
                  <span>Thực đơn mẫu không phù hợp với nhu cầu cá nhân</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-500">❌</span>
                  <span>Thiếu dữ liệu chính xác về calo và dinh dưỡng</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-500">❌</span>
                  <span>Tốn thời gian tính toán thủ công</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-green-200">
              <h3 className="text-xl font-semibold mb-4 text-green-600 flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Giải pháp MealPlan.vn
              </h3>
              <div className="space-y-3 text-left">
                <div className="flex items-start gap-2">
                  <span className="text-green-500">✅</span>
                  <span>Công thức tùy chỉnh theo chỉ số cơ thể và mục tiêu</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-500">✅</span>
                  <span>Trợ lý AI hỗ trợ 24/7 với dữ liệu chính xác</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-500">✅</span>
                  <span>Tiết kiệm thời gian với thực đơn tự động</span>
                </div>
              </div>
            </Card>
          </div>

          <Button className="bg-orange-500 hover:bg-orange-600 gap-2">
            Khám phá ngay
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          <div>
            <Badge variant="secondary" className="mb-4">Hành trình của bạn bắt đầu từ đây</Badge>
            <h2 className="text-4xl font-bold">3 bước đơn giản để xây dựng thực đơn hoàn hảo</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                1
              </div>
              <h3 className="text-xl font-semibold">Tạo tài khoản miễn phí Trọn Đời</h3>
              <p className="text-muted-foreground">Điền thông tin, thông số cơ thể, mục tiêu của bạn</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                2
              </div>
              <h3 className="text-xl font-semibold">Khám phá kho công thức</h3>
              <p className="text-muted-foreground">Sử dụng các công cụ thủ công hoặc Trợ Lý Dinh Dưỡng AI để lên thực đơn chỉ với một câu lệnh</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                3
              </div>
              <h3 className="text-xl font-semibold">Nâng cấp trải nghiệm</h3>
              <p className="text-muted-foreground">Chọn gói sử dụng phù hợp theo nhu cầu hoặc có thể tăng thu nhập của bạn lên X2-X4 lần với gói Together</p>
            </div>
          </div>

          <Button className="bg-orange-500 hover:bg-orange-600 gap-2">
            Bắt đầu ngay
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-background/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Câu Hỏi Thường Gặp</h2>
          
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1">
              <AccordionTrigger>Tôi không biết nấu ăn, liệu có áp dụng được không?</AccordionTrigger>
              <AccordionContent>
                Hoàn toàn có thể! MealPlan.vn cung cấp hướng dẫn chi tiết từng bước, video demo và công thức đơn giản phù hợp với người mới bắt đầu.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2">
              <AccordionTrigger>Tôi cần theo mục tiêu riêng (giảm cân/tăng cơ), hệ thống có hỗ trợ không?</AccordionTrigger>
              <AccordionContent>
                Có, hệ thống AI của chúng tôi sẽ tính toán calo và macro phù hợp với mục tiêu cá nhân của bạn dựa trên thông số cơ thể và mức độ vận động.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-3">
              <AccordionTrigger>Tôi đã thử nhiều meal plan nhưng đều bỏ giữa chừng, có gì khác biệt ở đây?</AccordionTrigger>
              <AccordionContent>
                MealPlan.vn tập trung vào món ăn Việt Nam quen thuộc, dễ thực hiện và có thể tùy chỉnh theo sở thích cá nhân, giúp bạn duy trì lâu dài hơn.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>Nếu tôi không đạt thì thời gian hoàn tiền ra sao?</AccordionTrigger>
              <AccordionContent>
                Chúng tôi có chính sách hoàn tiền 30 ngày không điều kiện nếu bạn không hài lòng với dịch vụ.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger>Tôi không chắc dịch vụ có phù hợp với mình, có bản dùng thử không?</AccordionTrigger>
              <AccordionContent>
                Có, bạn có thể đăng ký tài khoản miễn phí để trải nghiệm các tính năng cơ bản trước khi quyết định nâng cấp.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger>Tôi không am hiểu dinh dưỡng, liệu có cần kiến thức chuyên sâu không?</AccordionTrigger>
              <AccordionContent>
                Không cần! Trợ lý AI sẽ giải thích mọi thứ một cách đơn giản và cung cấp kiến thức dinh dưỡng cơ bản phù hợp với từng người.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold">Hãy Sẵn Sàng Bắt Đầu Hành Trình Dinh Dưỡng</h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Hãy thử ngay bây giờ
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              <Play className="h-4 w-4" />
              Xem video demo
            </Button>
          </div>

          <div className="max-w-md mx-auto">
            <div className="flex gap-2">
              <Input 
                placeholder="Nhập email của bạn" 
                className="flex-1"
              />
              <Button className="gap-2">
                <Mail className="h-4 w-4" />
                Đăng ký
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Bằng cách gửi, bạn đồng ý với Chính sách Bảo mật của chúng tôi
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-6 bg-background">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold text-primary mb-4">MealPlan.vn</div>
          <p className="text-muted-foreground">
            Nền tảng dinh dưỡng AI hàng đầu Việt Nam
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;