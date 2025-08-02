import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MessageCircle, Bot, Sparkles } from "lucide-react";

interface ChatAssistantPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ChatAssistantPopup({ open, onOpenChange }: ChatAssistantPopupProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" />
            Trợ lý AI của bạn
          </DialogTitle>
          <DialogDescription>
            Hỏi tôi bất cứ điều gì về dinh dưỡng và sức khỏe
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Tôi có thể giúp bạn:</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Tư vấn chế độ dinh dưỡng phù hợp</li>
              <li>• Gợi ý thực đơn hàng ngày</li>
              <li>• Tính toán calo và chỉ số cơ thể</li>
              <li>• Lời khuyên về luyện tập thể dục</li>
              <li>• Giải đáp thắc mắc về sức khỏe</li>
            </ul>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-medium">Một số câu hỏi gợi ý:</h4>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start text-xs">
                "Tôi cần thực đơn giảm cân cho 1 tuần"
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start text-xs">
                "Cách tính BMI và TDEE của tôi là gì?"
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start text-xs">
                "Thực phẩm nào tốt cho người tập gym?"
              </Button>
            </div>
          </div>
          
          <div className="flex flex-col space-y-2">
            <Button className="w-full">
              <MessageCircle className="mr-2 h-4 w-4" />
              Bắt đầu trò chuyện
            </Button>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Đóng
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}