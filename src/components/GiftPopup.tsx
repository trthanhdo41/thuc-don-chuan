import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Gift, Clock } from "lucide-react";

interface GiftPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GiftPopup({ open, onOpenChange }: GiftPopupProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-orange-500" />
            Nhận ngay 7 ngày Plan Library khi có 1 người đăng ký bằng tài khoản của bạn
          </DialogTitle>
          <DialogDescription>
            Chia sẻ với mọi người để nhận ưu đãi đặc biệt
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-orange-100 to-red-100 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-medium text-orange-800">Ưu đãi có thời hạn</span>
            </div>
            <p className="text-sm text-orange-700">
              Nhận ngay 7 ngày sử dụng Plan Library miễn phí khi bạn giới thiệu thành công 1 người bạn đăng ký!
            </p>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-medium">Cách thức hoạt động:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Chia sẻ link giới thiệu của bạn</li>
              <li>• Người bạn đăng ký tài khoản thành công</li>
              <li>• Bạn nhận ngay 7 ngày Plan Library miễn phí</li>
            </ul>
          </div>
          
          <div className="flex flex-col space-y-2">
            <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
              Nhận ngay 7 ngày Plan Library
            </Button>
            <Button variant="outline" className="w-full">
              Sao chép link giới thiệu
            </Button>
          </div>
          
          <div className="text-center">
            <Badge variant="secondary" className="text-xs">
              Ưu đãi áp dụng đến hết tháng này
            </Badge>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}