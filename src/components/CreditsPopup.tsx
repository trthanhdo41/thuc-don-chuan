import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Gift } from "lucide-react";

interface CreditsPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreditsPopup({ open, onOpenChange }: CreditsPopupProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-purple-100 to-pink-100 border-purple-200">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-purple-800">
            <Gift className="h-5 w-5 text-purple-600" />
            Nhận ngay 7 ngày Plan Library khi có 1 người đăng ký bằng link của bạn
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex justify-center mt-4">
          <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg">
            Chia sẻ với mọi người
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}