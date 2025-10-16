import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

export interface CustomerData {
  customerName: string;
  email: string;
  phone: string;
  notes: string;
  expirationDate: string;
  tags: string[];
}

interface CustomerInfoFormProps {
  formData: CustomerData;
  updateFormData: (data: Partial<CustomerData>) => void;
  onNext: () => void;
}

export function CustomerInfoForm({ formData, updateFormData, onNext }: CustomerInfoFormProps) {
  const [tagInput, setTagInput] = useState("");
  
  const isFormValid = () => {
    return formData.customerName && 
           formData.email && 
           formData.phone && 
           formData.expirationDate;
  };

  const handleAddTag = () => {
    if (tagInput.trim() && formData.tags.length < 3) {
      updateFormData({ tags: [...formData.tags, tagInput.trim()] });
      setTagInput("");
    }
  };

  const handleRemoveTag = (index: number) => {
    updateFormData({ tags: formData.tags.filter((_, i) => i !== index) });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Thông tin khách hàng</h2>
        <p className="text-muted-foreground">
          Nhập thông tin cơ bản của khách hàng để tạo hồ sơ cá nhân
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Thông tin liên hệ</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="customerName">Tên khách hàng *</Label>
              <Input
                id="customerName"
                value={formData.customerName}
                onChange={(e) => updateFormData({ customerName: e.target.value })}
                placeholder="Nhập tên khách hàng"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData({ email: e.target.value })}
                placeholder="Nhập email"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Số điện thoại *</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => updateFormData({ phone: e.target.value })}
                placeholder="Nhập số điện thoại"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="expirationDate">Ngày hết hạn *</Label>
              <Input
                id="expirationDate"
                type="date"
                value={formData.expirationDate}
                onChange={(e) => updateFormData({ expirationDate: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">Thẻ tag (tối đa 3)</Label>
            <div className="flex gap-2">
              <Input
                id="tags"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Nhập tag (ví dụ: Zalo, Messenger, Telegram)"
                disabled={formData.tags.length >= 3}
              />
              <Button 
                type="button"
                onClick={handleAddTag}
                disabled={!tagInput.trim() || formData.tags.length >= 3}
              >
                Thêm
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="gap-1">
                  {tag}
                  <X 
                    className="h-3 w-3 cursor-pointer" 
                    onClick={() => handleRemoveTag(index)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Ghi chú về khách hàng</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => updateFormData({ notes: e.target.value })}
              placeholder="Nhập ghi chú về khách hàng (tùy chọn)"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button 
          onClick={onNext}
          disabled={!isFormValid()}
          className="px-8 py-2"
        >
          Tiếp tục
        </Button>
      </div>
    </div>
  );
}