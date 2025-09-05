import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ThumbsUp, ThumbsDown, Lightbulb, HelpCircle } from "lucide-react";

interface FeedbackPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FeedbackPopup({ open, onOpenChange }: FeedbackPopupProps) {
  const [feedbackType, setFeedbackType] = useState<string>("");
  const [feedbackText, setFeedbackText] = useState("");

  const feedbackOptions = [
    {
      value: "like",
      label: "Tôi thích cái gì đó",
      icon: ThumbsUp,
      color: "text-green-600"
    },
    {
      value: "dislike", 
      label: "Tôi không thích cái gì đó",
      icon: ThumbsDown,
      color: "text-red-600"
    },
    {
      value: "suggestion",
      label: "Tôi có một đề xuất", 
      icon: Lightbulb,
      color: "text-yellow-600"
    },
    {
      value: "help",
      label: "Tôi cần trợ giúp / Tôi đang tìm kiếm thông tin",
      icon: HelpCircle,
      color: "text-blue-600"
    }
  ];

  const handleSubmit = () => {
    if (!feedbackType || !feedbackText.trim()) return;
    
    // Here you would typically send the feedback to your backend
    console.log("Feedback submitted:", { type: feedbackType, message: feedbackText });
    
    // Reset form and close popup
    setFeedbackType("");
    setFeedbackText("");
    onOpenChange(false);
    
    // Show success message (you could use a toast here)
    alert("Cảm ơn bạn đã gửi phản hồi!");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Gửi phản hồi</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Bạn có loại phản hồi nào?
            </label>
            <Select value={feedbackType} onValueChange={setFeedbackType}>
              <SelectTrigger>
                <SelectValue placeholder="Chọn loại phản hồi" />
              </SelectTrigger>
              <SelectContent>
                {feedbackOptions.map((option) => {
                  const IconComponent = option.icon;
                  return (
                    <SelectItem key={option.value} value={option.value}>
                      <div className="flex items-center gap-2">
                        <IconComponent className={`h-4 w-4 ${option.color}`} />
                        <span>{option.label}</span>
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Bạn thích gì nhất về Builder?
            </label>
            <Textarea
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Chia sẻ phản hồi của bạn..."
              className="min-h-[100px] resize-none"
            />
          </div>

          <div className="text-sm text-muted-foreground">
            Có vấn đề cần hỗ trợ?
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Hủy
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={!feedbackType || !feedbackText.trim()}
              className="bg-primary hover:bg-primary/90"
            >
              Gửi phản hồi
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}