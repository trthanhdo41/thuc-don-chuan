import { useState } from "react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search,
  MoreHorizontal,
  Plus,
  Edit,
  Eye,
  Trash2,
  Info
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Copy } from "lucide-react";
import { UserManagementPopup } from "./UserManagementPopup";
import { addHistoryItem } from "./HistorySection";
import { useToast } from "@/hooks/use-toast";

interface User {
  id: number;
  name: string;
  phone: string;
  description: string;
  expirationDate: string;
  status: "active" | "inactive";
  hasDistributionPermission: boolean;
  creditLimit?: string;
  tags: string[];
}

export function DistributionPage() {
  const { toast } = useToast();
  const [showUserPopup, setShowUserPopup] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showDistributionAccountPopup, setShowDistributionAccountPopup] = useState(false);
  const [selectedUserForAccount, setSelectedUserForAccount] = useState<User | null>(null);
  const [distributionUsername, setDistributionUsername] = useState("");
  const [distributionPassword, setDistributionPassword] = useState("");
  const [distributionLoginLink, setDistributionLoginLink] = useState("");
  
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: "tên người dùng",
      phone: "+1 (153) 197-1097",
      description: "Chị ABC ở phòng tập UFC Hóc Môn. đang béo phì, cần giảm cân cấp tốc",
      expirationDate: "1/3/2024",
      status: "active",
      hasDistributionPermission: false,
      creditLimit: "3 credit/ngày",
      tags: ["Zalo", "Messenger"]
    },
    {
      id: 2,
      name: "Nova",
      phone: "+1 (152) 197-1097",
      description: "Helps schedule and manage meetings with clients and team members.",
      expirationDate: "10/2/2024",
      status: "active",
      hasDistributionPermission: true,
      creditLimit: "5 credit/ngày",
      tags: ["Telegram", "Zalo"]
    }
  ]);

  const creditLimitOptions = [
    "3 credit/ngày",
    "5 credit/ngày",
    "6 credit/ngày",
    "7 credit/ngày"
  ];

  const handleAddUser = () => {
    // Track user addition in history
    addHistoryItem({
      type: 'distribution-edit',
      title: 'Thêm người dùng mới',
      description: 'Đang tạo trợ lý AI cho người dùng mới',
      details: { action: 'add_user' }
    });
    
    setEditingUser(null);
    setShowUserPopup(true);
  };

  const handleEditUser = (user: User) => {
    // Track user customization in history
    addHistoryItem({
      type: 'distribution-edit',
      title: 'Tùy chỉnh người dùng phân phối',
      description: `Đang chỉnh sửa thông tin cho "${user.name}"`,
      details: { userId: user.id, userName: user.name }
    });
    
    setEditingUser(user);
    setShowUserPopup(true);
  };

  const handleToggleDistributionPermission = (userId: number) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, hasDistributionPermission: !user.hasDistributionPermission }
        : user
    ));
  };

  const handleCreditLimitChange = (userId: number, creditLimit: string) => {
    setUsers(users.map(user =>
      user.id === userId
        ? { ...user, creditLimit }
        : user
    ));
  };

  const handleIdentifyUser = (userId: number) => {
    console.log("Identify user:", userId);
  };

  const handleDeleteUser = (userId: number) => {
    console.log("Delete user:", userId);
  };

  const handleCreateDistributionAccount = (user: User) => {
    setSelectedUserForAccount(user);
    setDistributionUsername("");
    setDistributionPassword("");
    setDistributionLoginLink("");
    setShowDistributionAccountPopup(true);
  };

  const handleGenerateLoginLink = () => {
    if (!distributionUsername || !distributionPassword) {
      toast({
        title: "Lỗi",
        description: "Vui lòng nhập tên đăng nhập và mật khẩu",
        variant: "destructive",
      });
      return;
    }
    
    const link = `${window.location.origin}/distribution-login?user=${encodeURIComponent(distributionUsername)}`;
    setDistributionLoginLink(link);
    
    toast({
      title: "Thành công",
      description: "Đã tạo link đăng nhập",
    });
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(distributionLoginLink);
    toast({
      title: "Đã sao chép",
      description: "Link đăng nhập đã được sao chép",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4">
        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input 
              placeholder="Search by name or purpose..." 
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Select defaultValue="all-functions">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-functions">All Functions</SelectItem>
              </SelectContent>
            </Select>
            
            <Select defaultValue="all-channels">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-channels">All Channels</SelectItem>
              </SelectContent>
            </Select>
            
            <Select defaultValue="all-status">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-status">All Status</SelectItem>
              </SelectContent>
            </Select>
            
            <Select defaultValue="most-recent">
              <SelectTrigger className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="most-recent">Most Recent</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Add User Card */}
        <Card className="border-2 border-dashed border-muted-foreground/20 hover:border-muted-foreground/40 transition-colors cursor-pointer" onClick={handleAddUser}>
          <CardContent className="flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-muted-foreground/40 flex items-center justify-center">
              <Plus className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Thêm người dùng mới</h3>
              <p className="text-sm text-muted-foreground">
                Tạo một trợ lý AI để giúp bạn lên thực đơn cá nhân hóa cho khách hàng
              </p>
            </div>
          </CardContent>
        </Card>

        {/* User Cards */}
        {users.map((user) => (
          <Card key={user.id} className="relative group transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1">
            {/* Gradient border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" style={{ padding: '2px' }}>
              <div className="w-full h-full bg-card rounded-lg" />
            </div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <span className="text-primary-foreground font-semibold text-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">{user.phone}</p>
                  </div>
                </div>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEditUser(user)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Chỉnh sửa trợ lý
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleIdentifyUser(user.id)}>
                      <Eye className="mr-2 h-4 w-4" />
                      Nhận diện người dùng
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDeleteUser(user.id)} className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Xóa trợ lý
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {user.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {user.tags.map((tag, index) => (
                  <Badge key={index} variant="outline">{tag}</Badge>
                ))}
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Ngày hết hạn</span>
                  <span className="text-sm font-semibold">{user.expirationDate}</span>
                </div>
              </div>
              
              <div className="space-y-3 mt-4 pt-4 border-t border-border">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p className="text-xs">
                            Tắt - để bạn lên thực đơn cho người dùng. Bật - cấp quyền để người dùng tự lên thực đơn (theo credits bạn cung cấp)
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <span className="text-sm text-muted-foreground">Cấp quyền phân phối</span>
                    <Switch 
                      checked={user.hasDistributionPermission}
                      onCheckedChange={() => handleToggleDistributionPermission(user.id)}
                    />
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {user.hasDistributionPermission && (
                      <Select 
                        value={user.creditLimit} 
                        onValueChange={(value) => handleCreditLimitChange(user.id, value)}
                      >
                        <SelectTrigger className="w-36 h-8 text-xs">
                          <SelectValue placeholder="Chọn hạn mức" />
                        </SelectTrigger>
                        <SelectContent>
                          {creditLimitOptions.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </div>
                
                {user.hasDistributionPermission && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => handleCreateDistributionAccount(user)}
                  >
                    Tạo tài khoản phân phối
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* User Management Popup */}
      <UserManagementPopup 
        open={showUserPopup}
        onOpenChange={setShowUserPopup}
        editingUser={editingUser}
      />

      {/* Distribution Account Creation Popup */}
      <Dialog open={showDistributionAccountPopup} onOpenChange={setShowDistributionAccountPopup}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tạo tài khoản phân phối</DialogTitle>
            <DialogDescription>
              Tạo tài khoản cho {selectedUserForAccount?.name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Tên đăng nhập</Label>
              <Input
                id="username"
                value={distributionUsername}
                onChange={(e) => setDistributionUsername(e.target.value)}
                placeholder="Nhập tên đăng nhập"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Mật khẩu</Label>
              <Input
                id="password"
                type="password"
                value={distributionPassword}
                onChange={(e) => setDistributionPassword(e.target.value)}
                placeholder="Nhập mật khẩu"
              />
            </div>
            
            <Button onClick={handleGenerateLoginLink} className="w-full">
              Nhận link đăng nhập
            </Button>
            
            {distributionLoginLink && (
              <div className="space-y-2">
                <Label>Link đăng nhập</Label>
                <div className="flex gap-2">
                  <Input
                    value={distributionLoginLink}
                    readOnly
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleCopyLink}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}