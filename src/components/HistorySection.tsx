import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Book, Apple, Users, MessageCircle, Camera, Eye } from "lucide-react";

export interface HistoryItem {
  id: string;
  type: 'library-view' | 'nutrition-update' | 'distribution-edit' | 'chat-query' | 'meal-upload';
  title: string;
  description: string;
  timestamp: Date;
  details?: any;
}

export function HistorySection() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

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

  // Sort history by timestamp (newest first)
  const sortedHistory = [...history].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Lịch sử hoạt động</h1>
        <p className="text-muted-foreground">
          Theo dõi tất cả hoạt động của bạn trên ứng dụng
        </p>
      </div>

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