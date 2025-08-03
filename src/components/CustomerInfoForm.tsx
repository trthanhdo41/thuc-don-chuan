import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export interface CustomerData {
  customerName: string;
  email: string;
  phone: string;
  notes: string;
  expirationDate: string;
}

interface CustomerInfoFormProps {
  formData: CustomerData;
  updateFormData: (data: Partial<CustomerData>) => void;
  onNext: () => void;
}

export function CustomerInfoForm({ formData, updateFormData, onNext }: CustomerInfoFormProps) {
  const isFormValid = () => {
    return formData.customerName && 
           formData.email && 
           formData.phone && 
           formData.expirationDate;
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