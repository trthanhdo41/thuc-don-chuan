# 🍽️ WEB THỰC ĐỜN AI - QUY TRÌNH TRIỂN KHAI ĐẦY ĐỦ

## 📋 TỔNG QUAN DỰ ÁN

### Mục tiêu
Xây dựng web application AI tự động lập thực đơn dựa trên calo, với phân quyền người dùng và các tính năng phụ trợ thông minh.

### Đối tượng người dùng
1. **Khách lẻ (Free/Basic)** - Người dùng cá nhân
2. **Doanh nghiệp (Business)** - Công ty, nhà hàng
3. **Huấn luyện viên (Coach/Premium)** - HLV thể hình, dinh dưỡng

---

## 🎯 TÍNH NĂNG CHÍNH

### 1. LẬP THỰC ĐƠN THEO CALO (Core Feature)
**Mô tả:** Hệ thống tự động đề xuất thực đơn dựa trên:
- Lượng calo mục tiêu
- Công thức nấu ăn có sẵn trong database
- Sở thích cá nhân
- Chế độ ăn (giảm cân, tăng cân, duy trì, ăn chay, keto...)

**Workflow:**
```
User nhập thông tin → AI phân tích → Lấy công thức từ DB → Tính toán calo → 
Tối ưu hóa → Đề xuất thực đơn 7 ngày
```

**Database cần:**
- Bảng `recipes` (công thức nấu ăn)
- Bảng `ingredients` (nguyên liệu + calo)
- Bảng `meal_plans` (thực đơn đã tạo)
- Bảng `nutrition_data` (thông tin dinh dưỡng)

**AI Logic:**
- Input: Calo mục tiêu, số bữa/ngày, sở thích
- Process: **Google Gemini 2.5 API** (FREE) hoặc OpenAI API
- Output: Danh sách món ăn cân bằng

**Tại sao dùng Gemini 2.5:**
- ✅ **MIỄN PHÍ** (1500 requests/day free tier)
- ✅ Nhanh hơn GPT-4
- ✅ Hiểu tiếng Việt tốt
- ✅ Multimodal (text + image)
- ✅ Context window 2M tokens

---

### 2. PHÂN QUYỀN NGƯỜI DÙNG (User Roles & Permissions)

#### 2.1. Khách lẻ (Free Tier)
**Quyền truy cập:**
- ✅ Tính calo thủ công
- ✅ Xem 3 thực đơn mẫu
- ✅ Lưu 1 thực đơn
- ❌ Không dùng AI
- ❌ Không phân tích ảnh
- ❌ Không export PDF

**Giới hạn:**
- Tối đa 10 tính toán calo/tháng
- 1 thực đơn được lưu

#### 2.2. Khách lẻ (Basic - Gói rẻ)
**Quyền truy cập:**
- ✅ Tính calo không giới hạn
- ✅ Tạo thực đơn bằng AI (5 lần/tháng)
- ✅ Lưu 5 thực đơn
- ✅ Export PDF basic
- ❌ Không phân tích ảnh
- ❌ Không share link công khai

**Giá đề xuất:** 99,000 VNĐ/tháng

#### 2.3. Doanh nghiệp (Business)
**Quyền truy cập:**
- ✅ Tất cả tính năng Basic
- ✅ Tạo thực đơn AI không giới hạn
- ✅ Lưu 50 thực đơn
- ✅ Quản lý team (5-10 users)
- ✅ Export PDF professional (có logo, branding)
- ✅ Phân tích ảnh món ăn (30 lần/tháng)
- ✅ Email automation
- ✅ Dashboard analytics

**Giá đề xuất:** 499,000 VNĐ/tháng

#### 2.4. HLV (Coach/Premium)
**Quyền truy cập:**
- ✅ Tất cả tính năng Business
- ✅ Tạo thực đơn cho khách hàng (unlimited)
- ✅ Phân tích ảnh không giới hạn
- ✅ Share link công khai với branding
- ✅ Tích hợp calendar
- ✅ Quản lý khách hàng (CRM nhỏ)
- ✅ Reports & Analytics
- ✅ API access (nếu cần)

**Giá đề xuất:** 999,000 VNĐ/tháng

**Database Schema:**
```javascript
users: {
  id, email, password, 
  role: 'free' | 'basic' | 'business' | 'coach',
  subscription_status: 'active' | 'inactive' | 'trial',
  subscription_end_date,
  usage_limit: { ai_generations, image_analysis, saved_meals }
}
```

---

### 3. TÍNH TOÁN CALO THỦ CÔNG (Manual Calculator)

**Mục đích:** Cho user free/basic tự tính calo

**Tính năng:**
1. **Tìm kiếm nguyên liệu**
   - Database 500+ nguyên liệu phổ biến VN
   - Autocomplete search
   - Hiển thị: tên, calo/100g, protein, carb, fat

2. **Thêm vào bữa ăn**
   - Nhập khối lượng (gram)
   - Tự động tính calo
   - Tổng hợp dinh dưỡng

3. **Lưu và theo dõi**
   - Lưu lịch sử bữa ăn
   - Chart theo ngày/tuần/tháng
   - So sánh với mục tiêu

**UI Components:**
```
- SearchBar (tìm nguyên liệu)
- IngredientCard (hiển thị thông tin)
- PortionInput (nhập khối lượng)
- NutritionSummary (tổng hợp)
- SaveButton (lưu bữa ăn)
```

**Formula:**
```
Tổng calo = Σ (calo_per_100g * khối_lượng / 100)
```

---

### 4. HỆ THỐNG EMAIL AUTOMATION (Cold/Warm Campaigns)

#### 4.1. Email Types

**A. Cold Email (Lead chưa biết đến sản phẩm)**
- Welcome series (3 emails)
- Giới thiệu tính năng
- Case studies
- Free trial offer

**B. Warm Email (User đã đăng ký/quan tâm)**
- Onboarding (5 emails)
- Tips sử dụng hiệu quả
- Upsell (nâng cấp gói)
- Re-engagement (user không active)

#### 4.2. Email Triggers (Tự động gửi khi...)
```javascript
Triggers = {
  // Cold
  'new_subscriber': 'Welcome Email',
  'download_guide': 'Nurture Series',
  
  // Warm
  'signup': 'Onboarding Day 1',
  'first_meal_created': 'Congratulations + Tips',
  'trial_day_3': 'Feature Highlight',
  'trial_day_7': 'Upgrade Offer',
  'trial_ending': 'Last Chance',
  
  // Retention
  'inactive_7_days': 'We Miss You',
  'inactive_30_days': 'Special Comeback Offer',
  'subscription_ending': 'Renewal Reminder',
  
  // Upsell
  'free_limit_reached': 'Upgrade to Basic',
  'basic_limit_reached': 'Upgrade to Business'
}
```

#### 4.3. Tech Stack cho Email
**Option 1: Firebase Functions + SendGrid**
```javascript
// Cloud Function
exports.sendWelcomeEmail = functions.auth.user().onCreate(async (user) => {
  await sendgrid.send({
    to: user.email,
    template_id: 'welcome-template',
    dynamic_data: { name: user.displayName }
  });
});
```

**Option 2: Mailchimp/Klaviyo (No-code)**
- Tích hợp webhook từ Firebase
- Tạo automation flows
- Segment users tự động

#### 4.4. Email Templates (Cần chuẩn bị)
1. `welcome.html` - Email chào mừng
2. `onboarding-day-1.html` - Hướng dẫn bắt đầu
3. `trial-ending.html` - Thông báo hết trial
4. `upgrade-offer.html` - Ưu đãi nâng cấp
5. `inactive-user.html` - Kích hoạt lại user
6. `weekly-digest.html` - Tổng hợp hàng tuần

---

### 5. TÍNH NĂNG PHỤ (Advanced Features)

#### 5.1. Phân tích món ăn qua ảnh (AI Image Recognition)

**Tech Stack: Google Gemini 2.5 Flash** ⭐ **RECOMMEND (FREE)**

**Tại sao chọn Gemini 2.5:**
- ✅ **MIỄN PHÍ** (1500 requests/day)
- ✅ Độ chính xác cao nhất (90%+)
- ✅ Hiểu món ăn Việt Nam tốt
- ✅ Trả về JSON structure dễ parse
- ✅ Nhanh (<2s/image)

**Workflow:**
```
User chụp/upload ảnh → 
Upload Firebase Storage (hoặc convert base64) → 
Gemini 2.5 Vision API phân tích → 
Parse JSON response → 
Match với recipes trong Firestore → 
Tính toán nutrition → 
Hiển thị kết quả + Disclaimer
```

**Code Implementation (Firebase Cloud Function):**

```javascript
// functions/src/analyzeFoodImage.ts
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { getStorage } from 'firebase-admin/storage';
import { getFirestore } from 'firebase-admin/firestore';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const analyzeFoodImage = onCall(async (request) => {
  // Check authentication
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'User must be logged in');
  }

  // Check usage limit
  const db = getFirestore();
  const userDoc = await db.collection('users').doc(request.auth.uid).get();
  const userData = userDoc.data();
  
  if (!userData) {
    throw new HttpsError('not-found', 'User not found');
  }

  // Enforce limits based on subscription
  const limits = {
    free: 0,
    basic: 0,
    business: 30,
    coach: 999999
  };

  const userLimit = limits[userData.role as keyof typeof limits];
  const usage = userData.usage?.image_analysis || { used: 0, reset_at: new Date() };

  if (usage.used >= userLimit) {
    throw new HttpsError('resource-exhausted', 'Usage limit reached');
  }

  const { imageUrl } = request.data;

  try {
    // Download image from Firebase Storage
    const bucket = getStorage().bucket();
    const file = bucket.file(imageUrl);
    const [buffer] = await file.download();
    const base64Image = buffer.toString('base64');

    // Call Gemini 2.5 Vision API
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash-exp" // hoặc "gemini-2.5-flash-preview-0514"
    });

    const prompt = `
Bạn là chuyên gia dinh dưỡng Việt Nam. Phân tích món ăn trong ảnh này.

Trả về ĐÚNG format JSON sau (không thêm markdown):
{
  "dish_name": "tên món ăn (tiếng Việt)",
  "dish_name_en": "dish name (English)",
  "cuisine_type": "Vietnamese/Chinese/Western/Japanese/Korean/Thai",
  "category": "Main Course/Soup/Dessert/Snack/Beverage",
  "ingredients": [
    {
      "name": "tên nguyên liệu",
      "estimated_amount": 100,
      "unit": "gram/ml/cái"
    }
  ],
  "nutrition": {
    "calories": số calo ước tính (số),
    "protein": gram protein (số),
    "carbs": gram carbs (số),
    "fat": gram fat (số),
    "fiber": gram fiber (số),
    "sodium": mg sodium (số)
  },
  "portion_size": "1 người/2-3 người/4-6 người",
  "confidence_score": 0-100 (số),
  "health_score": 0-10 (10 là healthy nhất),
  "dietary_tags": ["low-carb", "high-protein", "vegetarian", "vegan", "keto-friendly"],
  "cooking_method": "Luộc/Chiên/Nướng/Hấp/Xào",
  "notes": "Ghi chú đặc biệt (nếu có)"
}

LƯU Ý:
- Ước tính chính xác nhất dựa trên hình ảnh
- Nếu không chắc chắn, hạ confidence_score
- Chỉ trả về JSON, không thêm text khác
    `;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: 'image/jpeg',
          data: base64Image
        }
      }
    ]);

    const response = await result.response;
    let text = response.text();

    // Clean markdown nếu có
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    // Parse JSON
    const foodData = JSON.parse(text);

    // Try to match with existing recipes in DB
    const recipesSnapshot = await db.collection('recipes')
      .where('name', '==', foodData.dish_name)
      .limit(1)
      .get();

    let matchedRecipe = null;
    if (!recipesSnapshot.empty) {
      matchedRecipe = {
        id: recipesSnapshot.docs[0].id,
        ...recipesSnapshot.docs[0].data()
      };
    }

    // Update usage
    await db.collection('users').doc(request.auth.uid).update({
      'usage.image_analysis.used': usage.used + 1,
      'usage.image_analysis.last_used': new Date()
    });

    // Save analysis result
    await db.collection('image_analyses').add({
      user_id: request.auth.uid,
      image_url: imageUrl,
      result: foodData,
      matched_recipe: matchedRecipe,
      created_at: new Date()
    });

    return {
      success: true,
      data: foodData,
      matched_recipe: matchedRecipe,
      usage: {
        used: usage.used + 1,
        limit: userLimit
      }
    };

  } catch (error: any) {
    console.error('Error analyzing image:', error);
    throw new HttpsError('internal', `Failed to analyze image: ${error.message}`);
  }
});
```

**Frontend Usage (Next.js):**

```typescript
// app/features/ImageAnalysis.tsx
'use client';

import { useState } from 'react';
import { httpsCallable } from 'firebase/functions';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { functions, storage } from '@/lib/firebase';

export default function ImageAnalysis() {
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);

      // Upload to Firebase Storage
      const storageRef = ref(storage, `food-images/${Date.now()}_${file.name}`);
      await uploadBytes(storageRef, file);
      const imageUrl = await getDownloadURL(storageRef);

      // Call Cloud Function
      setAnalyzing(true);
      const analyzeFoodImage = httpsCallable(functions, 'analyzeFoodImage');
      const response = await analyzeFoodImage({ imageUrl });

      setResult(response.data);
      setAnalyzing(false);

    } catch (error: any) {
      console.error('Error:', error);
      alert(error.message);
    } finally {
      setUploading(false);
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Phân tích món ăn qua ảnh</h2>

      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        disabled={uploading || analyzing}
        className="mb-4"
      />

      {uploading && <p>Đang upload ảnh...</p>}
      {analyzing && <p>AI đang phân tích...</p>}

      {result && (
        <div className="mt-6 p-4 border rounded-lg">
          <h3 className="text-xl font-bold">{result.data.dish_name}</h3>
          <p className="text-gray-600">{result.data.dish_name_en}</p>
          
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="font-semibold">Dinh dưỡng:</p>
              <ul>
                <li>Calo: {result.data.nutrition.calories} kcal</li>
                <li>Protein: {result.data.nutrition.protein}g</li>
                <li>Carbs: {result.data.nutrition.carbs}g</li>
                <li>Fat: {result.data.nutrition.fat}g</li>
              </ul>
            </div>
            
            <div>
              <p className="font-semibold">Thông tin:</p>
              <p>Độ chắc chắn: {result.data.confidence_score}%</p>
              <p>Health Score: {result.data.health_score}/10</p>
              <p>Khẩu phần: {result.data.portion_size}</p>
            </div>
          </div>

          {result.matched_recipe && (
            <div className="mt-4 p-3 bg-green-50 rounded">
              <p className="text-green-700">
                ✅ Tìm thấy công thức tương tự trong database!
              </p>
              <a href={`/recipes/${result.matched_recipe.id}`} className="text-blue-600 underline">
                Xem công thức chi tiết →
              </a>
            </div>
          )}

          <p className="mt-4 text-xs text-gray-500">
            ⚠️ Kết quả chỉ mang tính tham khảo. Để chính xác nhất, vui lòng tính toán thủ công.
          </p>
        </div>
      )}
    </div>
  );
}
```

**Độ chính xác:** 85-92% với Gemini 2.5 (cần disclaimer)

**Giới hạn theo gói:**
- Free: 0 lần
- Basic: 0 lần  
- Business: 30 lần/tháng
- Coach: Unlimited

**Chi phí:** **$0** (FREE với 1500 requests/day)

#### 5.2. Export thực đơn ra PDF

**Tech Stack: jsPDF + jsPDF-AutoTable** ⭐ **RECOMMEND**

**Features:**
- Logo/branding tùy chỉnh (Business+)
- Layout đẹp, dễ in A4
- Bao gồm: tên món, nguyên liệu, cách làm, thông tin dinh dưỡng
- QR code (share link)
- Watermark cho free users
- Multi-page support

**Code Implementation (Cloud Function):**

```javascript
// functions/src/generatePDF.ts
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import QRCode from 'qrcode';

export const generateMealPlanPDF = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'User must be logged in');
  }

  const { mealPlanId } = request.data;
  const db = getFirestore();

  // Get meal plan
  const mealPlanDoc = await db.collection('meal_plans').doc(mealPlanId).get();
  if (!mealPlanDoc.exists) {
    throw new HttpsError('not-found', 'Meal plan not found');
  }

  const mealPlan = mealPlanDoc.data();
  
  // Get user info for branding
  const userDoc = await db.collection('users').doc(request.auth.uid).get();
  const user = userDoc.data();

  // Create PDF
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let currentY = 20;

  // === HEADER ===
  // Logo (if Business+ plan)
  if (user?.role === 'business' || user?.role === 'coach') {
    if (user?.branding?.logo_url) {
      try {
        doc.addImage(user.branding.logo_url, 'PNG', 15, 15, 30, 30);
        currentY = 50;
      } catch (e) {
        console.error('Logo load failed:', e);
      }
    }
  }

  // Title
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text(mealPlan.name || 'Thực đơn', pageWidth / 2, currentY, { align: 'center' });

  currentY += 10;

  // Summary
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Mục tiêu: ${mealPlan.target_calories} kcal/ngày`, 15, currentY);
  currentY += 7;
  doc.text(`Thời gian: ${mealPlan.duration_days} ngày`, 15, currentY);
  currentY += 7;
  doc.text(`Tạo ngày: ${new Date(mealPlan.created_at.toDate()).toLocaleDateString('vi-VN')}`, 15, currentY);
  currentY += 15;

  // === MEAL PLAN DAYS ===
  for (const day of mealPlan.days) {
    // Check if need new page
    if (currentY > pageHeight - 60) {
      doc.addPage();
      currentY = 20;
    }

    // Day header
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(`Ngày ${day.day_number} - ${day.date}`, 15, currentY);
    currentY += 8;

    // Meals table
    const tableData = day.meals.map(meal => [
      meal.meal_type === 'breakfast' ? '🌅 Sáng' :
      meal.meal_type === 'lunch' ? '☀️ Trưa' :
      meal.meal_type === 'dinner' ? '🌙 Tối' : '🍎 Snack',
      meal.recipe_name,
      `${meal.nutrition.calories} kcal`,
      `${meal.nutrition.protein}g`,
      `${meal.nutrition.carbs}g`,
      `${meal.nutrition.fat}g`
    ]);

    doc.autoTable({
      startY: currentY,
      head: [['Bữa', 'Món ăn', 'Calo', 'Protein', 'Carbs', 'Fat']],
      body: tableData,
      headStyles: {
        fillColor: [16, 185, 129], // Green
        textColor: 255,
        fontSize: 10,
        fontStyle: 'bold'
      },
      bodyStyles: {
        fontSize: 9
      },
      alternateRowStyles: {
        fillColor: [249, 250, 251]
      },
      margin: { left: 15, right: 15 }
    });

    currentY = (doc as any).lastAutoTable.finalY + 5;

    // Day total
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(
      `Tổng: ${day.total_nutrition.calories} kcal | ` +
      `Protein: ${day.total_nutrition.protein}g | ` +
      `Carbs: ${day.total_nutrition.carbs}g | ` +
      `Fat: ${day.total_nutrition.fat}g`,
      15,
      currentY
    );
    currentY += 10;
  }

  // === FOOTER (Last page) ===
  const lastPage = doc.internal.pages.length - 1;
  doc.setPage(lastPage);

  // QR Code (if public)
  if (mealPlan.is_public && mealPlan.public_url) {
    try {
      const qrCodeDataUrl = await QRCode.toDataURL(mealPlan.public_url);
      doc.addImage(qrCodeDataUrl, 'PNG', pageWidth - 40, pageHeight - 45, 25, 25);
      
      doc.setFontSize(8);
      doc.text('Scan để xem online', pageWidth - 40, pageHeight - 15, { align: 'left' });
    } catch (e) {
      console.error('QR code generation failed:', e);
    }
  }

  // Watermark for free users
  if (user?.role === 'free') {
    doc.setFontSize(40);
    doc.setTextColor(200, 200, 200);
    doc.text('FREE PLAN', pageWidth / 2, pageHeight / 2, {
      align: 'center',
      angle: 45
    });
  }

  // Branding footer
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(8);
  doc.text('Tạo bởi Web Thực Đơn AI', 15, pageHeight - 10);
  doc.text(`www.thucdonai.com`, pageWidth - 15, pageHeight - 10, { align: 'right' });

  // Save to Firebase Storage
  const pdfBuffer = Buffer.from(doc.output('arraybuffer'));
  const bucket = getStorage().bucket();
  const fileName = `pdfs/${request.auth.uid}/${mealPlanId}.pdf`;
  const file = bucket.file(fileName);

  await file.save(pdfBuffer, {
    metadata: {
      contentType: 'application/pdf'
    }
  });

  // Get download URL
  const [url] = await file.getSignedUrl({
    action: 'read',
    expires: '03-01-2030'
  });

  // Update meal plan with PDF URL
  await db.collection('meal_plans').doc(mealPlanId).update({
    pdf_url: url,
    pdf_generated_at: new Date()
  });

  return {
    success: true,
    pdf_url: url
  };
});
```

**Frontend Usage:**

```typescript
// app/components/PDFExportButton.tsx
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';

export default function PDFExportButton({ mealPlanId }: { mealPlanId: string }) {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      const generatePDF = httpsCallable(functions, 'generateMealPlanPDF');
      const result = await generatePDF({ mealPlanId });
      const { pdf_url } = result.data as any;

      // Download PDF
      window.open(pdf_url, '_blank');
    } catch (error: any) {
      alert(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={loading}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      {loading ? 'Đang tạo PDF...' : '📄 Export PDF'}
    </button>
  );
}
```

**Chi phí:** **$0** (jsPDF is free, chạy trên Cloud Functions free tier)

#### 5.3. Lưu thực đơn (Save & Manage Meal Plans)

**Database Schema:**
```javascript
meal_plans: {
  id: string,
  user_id: string,
  name: string,
  description: string,
  created_at: timestamp,
  updated_at: timestamp,
  
  days: [
    {
      day_number: 1,
      date: '2025-10-27',
      meals: [
        {
          meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack',
          recipe_id: string,
          recipe_name: string,
          portion_size: number,
          nutrition: {
            calories: number,
            protein: number,
            carbs: number,
            fat: number
          }
        }
      ],
      total_nutrition: {
        calories: number,
        protein: number,
        carbs: number,
        fat: number
      }
    }
  ],
  
  target_calories: number,
  target_protein: number,
  target_carbs: number,
  target_fat: number,
  duration_days: number,
  
  // Sharing & Social
  is_public: boolean,
  public_url: string | null,
  share_count: number,
  
  // Organization
  folder: string | null, // 'Giảm cân', 'Tăng cân', 'Personal'
  tags: string[], // ['diet', 'keto', 'vegan', 'high-protein']
  status: 'draft' | 'active' | 'completed' | 'archived',
  
  // Stats
  rating: number | null,
  reviews_count: number,
  saves_count: number, // Số lần được save bởi users khác
  
  // PDF
  pdf_url: string | null,
  pdf_generated_at: timestamp | null
}
```

**Features:**

**1. Folder/Category Organization**
```typescript
// Create folder
await db.collection('folders').add({
  user_id: userId,
  name: 'Giảm cân Q1 2025',
  color: '#10B981',
  icon: '🏋️',
  created_at: new Date()
});

// Move meal plan to folder
await db.collection('meal_plans').doc(mealPlanId).update({
  folder: folderId
});
```

**2. Search & Filter**
```typescript
// Search by name
const results = await db.collection('meal_plans')
  .where('user_id', '==', userId)
  .where('name', '>=', searchTerm)
  .where('name', '<=', searchTerm + '\uf8ff')
  .get();

// Filter by tags
const veganMealPlans = await db.collection('meal_plans')
  .where('user_id', '==', userId)
  .where('tags', 'array-contains', 'vegan')
  .get();

// Filter by status
const activePlans = await db.collection('meal_plans')
  .where('user_id', '==', userId)
  .where('status', '==', 'active')
  .orderBy('created_at', 'desc')
  .get();
```

**3. Duplicate & Edit**
```typescript
// Duplicate meal plan
async function duplicateMealPlan(mealPlanId: string, userId: string) {
  const original = await db.collection('meal_plans').doc(mealPlanId).get();
  const data = original.data();
  
  const duplicate = {
    ...data,
    name: `${data.name} (Copy)`,
    user_id: userId,
    created_at: new Date(),
    is_public: false,
    public_url: null,
    pdf_url: null,
    rating: null,
    reviews_count: 0
  };
  
  const newDoc = await db.collection('meal_plans').add(duplicate);
  return newDoc.id;
}
```

**4. Archive/Restore**
```typescript
// Archive
await db.collection('meal_plans').doc(mealPlanId).update({
  status: 'archived',
  archived_at: new Date()
});

// Restore
await db.collection('meal_plans').doc(mealPlanId).update({
  status: 'active',
  archived_at: null
});
```

**5. Usage Limit Enforcement**
```typescript
// Check before saving
async function canSaveMealPlan(userId: string): Promise<boolean> {
  const userDoc = await db.collection('users').doc(userId).get();
  const user = userDoc.data();
  
  const limits = {
    free: 1,
    basic: 5,
    business: 50,
    coach: 999999
  };
  
  const userLimit = limits[user.role];
  
  const savedCount = await db.collection('meal_plans')
    .where('user_id', '==', userId)
    .where('status', 'in', ['draft', 'active'])
    .count()
    .get();
  
  return savedCount.data().count < userLimit;
}
```

#### 5.4. Đánh giá & Review (Rating System)

**Đánh giá 2 loại:**
1. **Đánh giá thực đơn** (public meal plans)
2. **Đánh giá công thức** (recipes)

**Database Schema:**
```javascript
reviews: {
  id: string,
  user_id: string,
  user_name: string,
  user_avatar: string,
  
  target_type: 'meal_plan' | 'recipe',
  target_id: string,
  
  rating: number, // 1-5
  title: string,
  comment: string,
  images: string[], // URLs
  
  // Moderation
  status: 'pending' | 'approved' | 'rejected',
  
  // Social
  helpful_count: number,
  helpful_by: string[], // user IDs who marked helpful
  
  // Metadata
  created_at: timestamp,
  updated_at: timestamp,
  
  // Response from owner
  owner_response: {
    message: string,
    responded_at: timestamp
  } | null
}
```

**Implementation:**

```typescript
// functions/src/addReview.ts
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

export const addReview = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Must be logged in');
  }

  const { targetType, targetId, rating, title, comment, images } = request.data;

  // Validation
  if (rating < 1 || rating > 5) {
    throw new HttpsError('invalid-argument', 'Rating must be 1-5');
  }

  const db = getFirestore();

  // Check if user already reviewed
  const existingReview = await db.collection('reviews')
    .where('user_id', '==', request.auth.uid)
    .where('target_type', '==', targetType)
    .where('target_id', '==', targetId)
    .limit(1)
    .get();

  if (!existingReview.empty) {
    throw new HttpsError('already-exists', 'You already reviewed this');
  }

  // Get user info
  const userDoc = await db.collection('users').doc(request.auth.uid).get();
  const user = userDoc.data();

  // Create review
  const reviewRef = await db.collection('reviews').add({
    user_id: request.auth.uid,
    user_name: user?.display_name || 'Anonymous',
    user_avatar: user?.avatar_url || null,
    target_type: targetType,
    target_id: targetId,
    rating,
    title,
    comment,
    images: images || [],
    status: 'approved', // or 'pending' if need moderation
    helpful_count: 0,
    helpful_by: [],
    created_at: new Date(),
    updated_at: new Date(),
    owner_response: null
  });

  // Update target's average rating
  const collection = targetType === 'meal_plan' ? 'meal_plans' : 'recipes';
  
  // Get all reviews for this target
  const allReviews = await db.collection('reviews')
    .where('target_type', '==', targetType)
    .where('target_id', '==', targetId)
    .where('status', '==', 'approved')
    .get();

  const totalRating = allReviews.docs.reduce((sum, doc) => sum + doc.data().rating, 0);
  const avgRating = totalRating / allReviews.size;

  await db.collection(collection).doc(targetId).update({
    rating: avgRating,
    reviews_count: FieldValue.increment(1)
  });

  return {
    success: true,
    review_id: reviewRef.id,
    new_avg_rating: avgRating
  };
});

// Mark review as helpful
export const markReviewHelpful = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Must be logged in');
  }

  const { reviewId } = request.data;
  const db = getFirestore();

  const reviewRef = db.collection('reviews').doc(reviewId);
  const review = await reviewRef.get();

  if (!review.exists) {
    throw new HttpsError('not-found', 'Review not found');
  }

  const helpfulBy = review.data()?.helpful_by || [];

  if (helpfulBy.includes(request.auth.uid)) {
    // Remove helpful
    await reviewRef.update({
      helpful_by: FieldValue.arrayRemove(request.auth.uid),
      helpful_count: FieldValue.increment(-1)
    });
  } else {
    // Add helpful
    await reviewRef.update({
      helpful_by: FieldValue.arrayUnion(request.auth.uid),
      helpful_count: FieldValue.increment(1)
    });
  }

  return { success: true };
});
```

**Frontend Component:**

```typescript
// app/components/ReviewList.tsx
export default function ReviewList({ targetType, targetId }: Props) {
  const [reviews, setReviews] = useState<Review[]>([]);
  
  useEffect(() => {
    const unsubscribe = onSnapshot(
      query(
        collection(db, 'reviews'),
        where('target_type', '==', targetType),
        where('target_id', '==', targetId),
        where('status', '==', 'approved'),
        orderBy('created_at', 'desc')
      ),
      (snapshot) => {
        const reviewsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setReviews(reviewsData as Review[]);
      }
    );
    
    return () => unsubscribe();
  }, [targetType, targetId]);
  
  return (
    <div className="space-y-4">
      {reviews.map(review => (
        <div key={review.id} className="border rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <img src={review.user_avatar} className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold">{review.user_name}</p>
              <div className="flex items-center">
                {'⭐'.repeat(review.rating)}
                <span className="ml-2 text-sm text-gray-500">
                  {review.created_at.toDate().toLocaleDateString('vi-VN')}
                </span>
              </div>
            </div>
          </div>
          
          {review.title && <h4 className="font-semibold mb-1">{review.title}</h4>}
          <p className="text-gray-700">{review.comment}</p>
          
          {review.images.length > 0 && (
            <div className="flex gap-2 mt-2">
              {review.images.map((img, i) => (
                <img key={i} src={img} className="w-20 h-20 object-cover rounded" />
              ))}
            </div>
          )}
          
          <button
            onClick={() => handleMarkHelpful(review.id)}
            className="mt-2 text-sm text-gray-600 hover:text-blue-600"
          >
            👍 Helpful ({review.helpful_count})
          </button>
        </div>
      ))}
    </div>
  );
}
```

#### 5.5. Share Link & Referral System

**2 loại share:**
1. **Share thực đơn** (public meal plan link)
2. **Referral link** (giới thiệu bạn bè)

---

### A. SHARE THỰC ĐƠN CÔNG KHAI

**Features:**
- Tạo public URL cho meal plan
- Social media share
- Embed code (cho website)
- QR code
- Copy link

**Implementation:**

```typescript
// functions/src/shareMealPlan.ts
export const makeMealPlanPublic = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Must be logged in');
  }

  const { mealPlanId } = request.data;
  const db = getFirestore();

  // Check ownership
  const mealPlanDoc = await db.collection('meal_plans').doc(mealPlanId).get();
  if (mealPlanDoc.data()?.user_id !== request.auth.uid) {
    throw new HttpsError('permission-denied', 'Not your meal plan');
  }

  // Generate unique public URL
  const publicSlug = `${nanoid(10)}`; // e.g., 'xK9mP2qR1v'
  const publicUrl = `https://thucdonai.com/p/${publicSlug}`;

  await db.collection('meal_plans').doc(mealPlanId).update({
    is_public: true,
    public_url: publicUrl,
    public_slug: publicSlug,
    made_public_at: new Date()
  });

  return {
    success: true,
    public_url: publicUrl
  };
});
```

**Frontend Share Button:**

```typescript
// app/components/ShareMealPlanButton.tsx
export default function ShareMealPlanButton({ mealPlan }: Props) {
  const [showModal, setShowModal] = useState(false);
  const [publicUrl, setPublicUrl] = useState(mealPlan.public_url);

  const handleMakePublic = async () => {
    const makePublic = httpsCallable(functions, 'makeMealPlanPublic');
    const result = await makePublic({ mealPlanId: mealPlan.id });
    setPublicUrl(result.data.public_url);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    toast.success('Đã copy link!');
  };

  const handleShareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(publicUrl)}`;
    window.open(url, '_blank');
  };

  const handleShareZalo = () => {
    const url = `https://sp.zalo.me/share_inline?url=${encodeURIComponent(publicUrl)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      <button onClick={() => setShowModal(true)}>🔗 Share</button>
      
      {showModal && (
        <div className="modal">
          <h3>Chia sẻ thực đơn</h3>
          
          {!publicUrl ? (
            <button onClick={handleMakePublic}>Tạo link công khai</button>
          ) : (
            <>
              <input value={publicUrl} readOnly />
              <button onClick={handleCopyLink}>📋 Copy link</button>
              
              <div className="social-share mt-4">
                <button onClick={handleShareFacebook}>📘 Facebook</button>
                <button onClick={handleShareZalo}>💬 Zalo</button>
                <button>📷 Instagram</button>
              </div>
              
              {/* QR Code */}
              <QRCodeCanvas value={publicUrl} size={200} className="mt-4" />
            </>
          )}
        </div>
      )}
    </>
  );
}
```

---

### B. REFERRAL SYSTEM (Giới thiệu bạn bè)

**Mục đích:** Viral growth marketing

**Rewards:**
- Free user giới thiệu → +5 AI generations bonus
- Basic user giới thiệu → +1 tháng free khi referee upgrade
- Business/Coach → -10% tháng tiếp theo cho mỗi referral

**Database Schema:**
```javascript
referrals: {
  id: string,
  referrer_id: string, // Người giới thiệu
  referee_id: string, // Người được giới thiệu
  referral_code: string, // Mã unique
  
  status: 'pending' | 'signed_up' | 'paid' | 'rewarded',
  
  // Rewards
  reward_type: 'ai_credits' | 'free_month' | 'discount',
  reward_amount: number,
  reward_given: boolean,
  reward_given_at: timestamp | null,
  
  // Tracking
  referee_signed_up_at: timestamp | null,
  referee_first_payment_at: timestamp | null,
  
  created_at: timestamp
}

// User collection thêm:
users: {
  ...existing_fields,
  referral_code: string, // Mã riêng của user
  referred_by: string | null, // Được giới thiệu bởi ai
  referral_stats: {
    total_referrals: number,
    successful_referrals: number, // Đã trả tiền
    total_rewards_earned: number
  }
}
```

**Implementation:**

```typescript
// functions/src/referral.ts

// Tạo referral code khi user đăng ký
export const onUserCreate = functions.auth.user().onCreate(async (user) => {
  const db = getFirestore();
  
  // Generate unique referral code
  const referralCode = `${user.displayName?.substring(0, 3).toUpperCase() || 'USR'}${nanoid(6)}`;
  
  await db.collection('users').doc(user.uid).set({
    email: user.email,
    referral_code: referralCode,
    referred_by: null,
    referral_stats: {
      total_referrals: 0,
      successful_referrals: 0,
      total_rewards_earned: 0
    },
    created_at: new Date()
  });
});

// Apply referral code khi sign up
export const applyReferralCode = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Must be logged in');
  }

  const { referralCode } = request.data;
  const db = getFirestore();

  // Find referrer
  const referrerQuery = await db.collection('users')
    .where('referral_code', '==', referralCode)
    .limit(1)
    .get();

  if (referrerQuery.empty) {
    throw new HttpsError('not-found', 'Invalid referral code');
  }

  const referrer = referrerQuery.docs[0];
  const referrerId = referrer.id;

  // Check if user already used a referral code
  const currentUser = await db.collection('users').doc(request.auth.uid).get();
  if (currentUser.data()?.referred_by) {
    throw new HttpsError('already-exists', 'You already used a referral code');
  }

  // Create referral record
  await db.collection('referrals').add({
    referrer_id: referrerId,
    referee_id: request.auth.uid,
    referral_code: referralCode,
    status: 'signed_up',
    reward_type: 'ai_credits',
    reward_amount: 5,
    reward_given: false,
    reward_given_at: null,
    referee_signed_up_at: new Date(),
    referee_first_payment_at: null,
    created_at: new Date()
  });

  // Update referee
  await db.collection('users').doc(request.auth.uid).update({
    referred_by: referrerId
  });

  // Update referrer stats
  await db.collection('users').doc(referrerId).update({
    'referral_stats.total_referrals': FieldValue.increment(1)
  });

  return { success: true };
});

// Give rewards when referee makes first payment
export const onFirstPayment = functions.firestore
  .document('payments/{paymentId}')
  .onCreate(async (snap, context) => {
    const payment = snap.data();
    const userId = payment.user_id;
    const db = getFirestore();

    // Check if this is first payment
    const user = await db.collection('users').doc(userId).get();
    if (!user.data()?.referred_by) return; // No referrer

    // Find referral record
    const referralQuery = await db.collection('referrals')
      .where('referee_id', '==', userId)
      .where('status', '==', 'signed_up')
      .limit(1)
      .get();

    if (referralQuery.empty) return;

    const referralDoc = referralQuery.docs[0];
    const referral = referralDoc.data();

    // Update referral status
    await referralDoc.ref.update({
      status: 'paid',
      referee_first_payment_at: new Date()
    });

    // Give reward to referrer
    const referrer = await db.collection('users').doc(referral.referrer_id).get();
    const referrerData = referrer.data();

    let rewardAmount = 5; // Default AI credits
    let rewardType = 'ai_credits';

    if (referrerData?.role === 'basic') {
      rewardType = 'free_month';
      rewardAmount = 1;
    } else if (referrerData?.role === 'business' || referrerData?.role === 'coach') {
      rewardType = 'discount';
      rewardAmount = 10; // 10%
    }

    // Apply reward
    if (rewardType === 'ai_credits') {
      await db.collection('users').doc(referral.referrer_id).update({
        'usage.ai_generations.bonus': FieldValue.increment(rewardAmount)
      });
    }

    // Mark as rewarded
    await referralDoc.ref.update({
      status: 'rewarded',
      reward_given: true,
      reward_given_at: new Date(),
      reward_type: rewardType,
      reward_amount: rewardAmount
    });

    // Update referrer stats
    await db.collection('users').doc(referral.referrer_id).update({
      'referral_stats.successful_referrals': FieldValue.increment(1),
      'referral_stats.total_rewards_earned': FieldValue.increment(rewardAmount)
    });

    // Send notification email
    // ... (SendGrid code)
  });
```

**Frontend Referral Dashboard:**

```typescript
// app/dashboard/referrals/page.tsx
export default function ReferralDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const referralLink = `https://thucdonai.com/signup?ref=${user?.referral_code}`;

  return (
    <div>
      <h2>Giới thiệu bạn bè</h2>
      
      <div className="referral-link">
        <input value={referralLink} readOnly />
        <button onClick={() => navigator.clipboard.writeText(referralLink)}>
          Copy link
        </button>
      </div>

      <div className="stats grid grid-cols-3 gap-4 mt-6">
        <div className="stat-card">
          <h3>{stats?.total_referrals || 0}</h3>
          <p>Tổng lời mời</p>
        </div>
        <div className="stat-card">
          <h3>{stats?.successful_referrals || 0}</h3>
          <p>Đã trả phí</p>
        </div>
        <div className="stat-card">
          <h3>{stats?.total_rewards_earned || 0}</h3>
          <p>Phần thưởng</p>
        </div>
      </div>

      <div className="share-buttons mt-6">
        <button onClick={() => shareToFacebook(referralLink)}>
          📘 Share Facebook
        </button>
        <button onClick={() => shareToZalo(referralLink)}>
          💬 Share Zalo
        </button>
        <button onClick={() => shareToEmail(referralLink)}>
          ✉️ Email
        </button>
      </div>
    </div>
  );
}
```

---

## 🔐 ĐĂNG KÝ / ĐĂNG NHẬP ĐẦY ĐỦ

### Authentication Methods

#### 1. Email/Password (Traditional)
```javascript
// Firebase Auth
await createUserWithEmailAndPassword(auth, email, password);
await signInWithEmailAndPassword(auth, email, password);
```

**Features:**
- Email verification (bắt buộc)
- Password strength meter
- Forgot password
- Change password
- 2FA (optional, cho Business+)

#### 2. Social Login
- ✅ Google
- ✅ Facebook
- ✅ Apple (iOS)
- ⚠️ Zalo (nếu có API)

```javascript
// Google Sign In
await signInWithPopup(auth, googleProvider);
```

#### 3. Phone Number (OTP)
```javascript
// Firebase Phone Auth
const confirmation = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
await confirmation.confirm(otpCode);
```

### User Profile Management
```javascript
user_profiles: {
  uid: string,
  email: string,
  phone: string,
  display_name: string,
  avatar_url: string,
  
  // Thông tin cá nhân
  age: number,
  gender: 'male' | 'female' | 'other',
  height: number, // cm
  weight: number, // kg
  activity_level: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active',
  goal: 'lose_weight' | 'gain_weight' | 'maintain' | 'build_muscle',
  
  // Sở thích
  dietary_preferences: ['vegetarian', 'vegan', 'halal', 'keto'],
  allergies: ['nuts', 'seafood', 'dairy'],
  disliked_ingredients: [],
  
  // Subscription
  role: 'free' | 'basic' | 'business' | 'coach',
  subscription: {
    plan: string,
    status: string,
    start_date: timestamp,
    end_date: timestamp,
    auto_renew: boolean
  },
  
  // Stats
  created_at: timestamp,
  last_login: timestamp,
  total_meals_created: number,
  total_calories_tracked: number
}
```

### Security
- ✅ JWT tokens (Firebase tự quản lý)
- ✅ HTTPS only
- ✅ CSRF protection
- ✅ Rate limiting (chống brute force)
- ✅ Encrypted passwords (Firebase tự động)
- ✅ Session management
- ✅ Logout all devices

---

## 🏗️ KIẾN TRÚC HỆ THỐNG (FIREBASE)

### Tech Stack Đề Xuất

```
┌─────────────────────────────────────────┐
│         FRONTEND (Next.js 14)           │
│  - TypeScript                           │
│  - Tailwind CSS                         │
│  - Shadcn UI / Ant Design               │
│  - React Query (data fetching)          │
│  - Zustand (state management)           │
└─────────────────────────────────────────┘
                  ↕ HTTPS
┌─────────────────────────────────────────┐
│      FIREBASE SERVICES                  │
├─────────────────────────────────────────┤
│ 🔐 Firebase Authentication              │
│    - Email/Password                     │
│    - Google, Facebook OAuth             │
│    - Phone OTP                          │
├─────────────────────────────────────────┤
│ 🗄️ Cloud Firestore (NoSQL Database)    │
│    Collections:                         │
│    - users                              │
│    - recipes                            │
│    - ingredients                        │
│    - meal_plans                         │
│    - reviews                            │
│    - referrals                          │
├─────────────────────────────────────────┤
│ 📦 Firebase Storage                     │
│    - User avatars                       │
│    - Food images                        │
│    - Recipe photos                      │
│    - Generated PDFs                     │
├─────────────────────────────────────────┤
│ ⚡ Cloud Functions (Backend Logic)      │
│    - AI meal generation                 │
│    - Image analysis                     │
│    - PDF generation                     │
│    - Email triggers                     │
│    - Subscription webhooks              │
│    - Cron jobs (daily reports)          │
├─────────────────────────────────────────┤
│ 🌐 Firebase Hosting                     │
│    - Static site deployment             │
│    - CDN auto                           │
│    - SSL certificate                    │
└─────────────────────────────────────────┘
                  ↕
┌─────────────────────────────────────────┐
│      THIRD-PARTY SERVICES               │
├─────────────────────────────────────────┤
│ 🤖 Google Gemini 2.5 API ⭐ FREE       │
│    - Meal generation (AI)               │
│    - Image analysis (Vision)            │
│    - FREE 1500 requests/day             │
├─────────────────────────────────────────┤
│ 📧 SendGrid (Email)                     │
│    - Transactional emails               │
│    - Marketing campaigns                │
│    - FREE 100 emails/day                │
├─────────────────────────────────────────┤
│ 💳 Stripe / VNPay (Payment)             │
│    - Subscription billing               │
│    - Payment processing                 │
│    - Webhooks for automation            │
├─────────────────────────────────────────┤
│ 📊 Google Analytics 4 (FREE)            │
│    - User behavior tracking             │
│    - Conversion funnel                  │
│    - Custom events                      │
└─────────────────────────────────────────┘
```

### Firebase Collections Structure

#### 1. Users Collection
```javascript
/users/{userId}
{
  email: "user@example.com",
  role: "basic",
  profile: { ... },
  subscription: { ... },
  usage: {
    ai_generations: { used: 3, limit: 5, reset_at: timestamp },
    image_analysis: { used: 0, limit: 0, reset_at: timestamp },
    saved_meals: { count: 2, limit: 5 }
  },
  created_at: timestamp,
  updated_at: timestamp
}
```

#### 2. Recipes Collection
```javascript
/recipes/{recipeId}
{
  name: "Phở Bò",
  description: "Phở bò Hà Nội truyền thống",
  cuisine: "Vietnamese",
  category: "Main Course",
  prep_time: 30, // minutes
  cook_time: 120,
  servings: 4,
  difficulty: "medium",
  
  ingredients: [
    {
      ingredient_id: "beef-bones",
      amount: 1000,
      unit: "gram",
      calories_per_serving: 150
    }
  ],
  
  instructions: [
    "Luộc xương bò...",
    "Nấu nước dùng..."
  ],
  
  nutrition: {
    calories: 450,
    protein: 25,
    carbs: 50,
    fat: 15,
    fiber: 3,
    sodium: 800
  },
  
  images: ["url1", "url2"],
  tags: ["beef", "soup", "traditional"],
  
  // SEO
  slug: "pho-bo-ha-noi",
  
  // Stats
  rating: 4.5,
  reviews_count: 120,
  saves_count: 450,
  
  created_by: "admin",
  created_at: timestamp
}
```

#### 3. Ingredients Collection
```javascript
/ingredients/{ingredientId}
{
  name: "Thịt bò nạc",
  name_en: "Lean Beef",
  category: "meat",
  
  nutrition_per_100g: {
    calories: 250,
    protein: 26,
    carbs: 0,
    fat: 15,
    fiber: 0,
    vitamins: { A: 0, C: 0, D: 0 },
    minerals: { iron: 2.6, calcium: 18 }
  },
  
  common_units: [
    { unit: "gram", conversion: 1 },
    { unit: "lạng", conversion: 100 },
    { unit: "kg", conversion: 1000 }
  ],
  
  average_price: 180000, // VND/kg
  seasonal: false,
  
  allergens: [],
  dietary_tags: ["high-protein", "keto-friendly"]
}
```

#### 4. Meal Plans Collection
```javascript
/meal_plans/{mealPlanId}
{
  user_id: "userId",
  name: "Thực đơn giảm cân tuần 1",
  description: "1500 kcal/ngày",
  
  target_calories: 1500,
  target_protein: 100,
  target_carbs: 150,
  target_fat: 50,
  
  duration_days: 7,
  
  days: [
    {
      day_number: 1,
      date: "2025-10-27",
      meals: [
        {
          meal_type: "breakfast",
          recipe_id: "recipeId1",
          recipe_name: "Yến mạch với trái cây",
          portion_size: 1,
          nutrition: { calories: 300, protein: 10, carbs: 45, fat: 8 }
        },
        {
          meal_type: "lunch",
          recipe_id: "recipeId2",
          recipe_name: "Cơm gà luộc",
          portion_size: 1,
          nutrition: { calories: 500, protein: 35, carbs: 60, fat: 12 }
        }
      ],
      total_nutrition: { calories: 1450, protein: 95, carbs: 148, fat: 48 }
    }
  ],
  
  // Sharing
  is_public: false,
  public_url: null,
  share_count: 0,
  
  // Stats
  rating: null,
  completed: false,
  
  created_at: timestamp,
  updated_at: timestamp
}
```

#### 5. Subcollections & Indexes

**Reviews (subcollection of recipes & meal_plans)**
```javascript
/recipes/{recipeId}/reviews/{reviewId}
{
  user_id: "userId",
  user_name: "Nguyễn A",
  rating: 5,
  comment: "Rất ngon!",
  images: [],
  helpful_count: 10,
  created_at: timestamp
}
```

**Firestore Indexes cần tạo:**
```javascript
// Composite indexes
recipes: [cuisine, rating]
recipes: [category, created_at]
meal_plans: [user_id, created_at]
meal_plans: [is_public, rating]
```

---

## 🔄 QUY TRÌNH TRIỂN KHAI (DEVELOPMENT ROADMAP)

### Phase 1: Foundation (Tuần 1-2)

#### Sprint 1.1: Setup & Authentication
- [ ] Init Next.js project với TypeScript
- [ ] Setup Firebase project
- [ ] Configure Firebase Authentication
- [ ] Implement login/signup UI
- [ ] Email verification flow
- [ ] Social login (Google, Facebook)
- [ ] Password reset flow
- [ ] User profile CRUD

**Deliverables:**
- Authentication hoàn chỉnh
- User dashboard cơ bản

#### Sprint 1.2: Database Schema & Admin
- [ ] Design Firestore collections
- [ ] Seed initial data (100 recipes, 200 ingredients)
- [ ] Admin panel (thêm/sửa/xóa recipes)
- [ ] Recipe CRUD operations
- [ ] Ingredient CRUD operations
- [ ] Search & filter recipes

**Deliverables:**
- Database có dữ liệu mẫu
- Admin panel hoạt động

---

### Phase 2: Core Features (Tuần 3-5)

#### Sprint 2.1: Manual Calorie Calculator
- [ ] Ingredient search UI
- [ ] Add to meal builder
- [ ] Calculate nutrition
- [ ] Save meal history
- [ ] Charts & visualization
- [ ] Daily/weekly reports

**Deliverables:**
- Calculator hoàn chỉnh
- Free users có thể dùng

#### Sprint 2.2: AI Meal Plan Generation
- [ ] User intake form (goal, preferences)
- [ ] AI prompt engineering (GPT-4)
- [ ] Algorithm tối ưu hóa
- [ ] Generate 7-day meal plan
- [ ] Nutrition validation
- [ ] Save/edit meal plans

**Deliverables:**
- AI generation hoạt động
- Basic+ users có thể tạo thực đơn

#### Sprint 2.3: Subscription & Payment
- [ ] Pricing page
- [ ] Stripe/VNPay integration
- [ ] Subscription plans (Basic, Business, Coach)
- [ ] Payment webhooks
- [ ] Usage tracking & limits
- [ ] Upgrade/downgrade flow
- [ ] Invoice generation

**Deliverables:**
- Payment hoàn chỉnh
- Phân quyền theo gói

---

### Phase 3: Advanced Features (Tuần 6-8)

#### Sprint 3.1: Image Analysis
- [ ] Upload image UI
- [ ] OpenAI Vision API integration
- [ ] Parse AI response
- [ ] Match với recipes trong DB
- [ ] Display nutrition estimate
- [ ] Save analyzed meals
- [ ] Usage limit enforcement

**Deliverables:**
- Phân tích ảnh hoạt động
- Business+ users có thể dùng

#### Sprint 3.2: PDF Export
- [ ] PDF template design
- [ ] jsPDF/Puppeteer integration
- [ ] Branding customization (logo, colors)
- [ ] Generate PDF server-side (Cloud Function)
- [ ] Download/email PDF
- [ ] Watermark cho free users

**Deliverables:**
- Export PDF hoàn chỉnh
- Templates đẹp, dễ in

#### Sprint 3.3: Social Features
- [ ] Public meal plan page
- [ ] Share link generation
- [ ] Rating & review system
- [ ] Comments
- [ ] Save/favorite meal plans
- [ ] Follow users/coaches

**Deliverables:**
- Community features hoạt động
- Viral potential

---

### Phase 4: Automation & Growth (Tuần 9-10)

#### Sprint 4.1: Email Automation
- [ ] SendGrid integration
- [ ] Email templates (10+)
- [ ] Trigger setup (Cloud Functions)
- [ ] Segment users
- [ ] A/B testing emails
- [ ] Analytics tracking

**Flows:**
1. Welcome series (3 emails)
2. Onboarding (5 emails)
3. Trial ending (2 emails)
4. Inactive users (2 emails)
5. Upgrade prompts (3 emails)

**Deliverables:**
- Email automation hoạt động
- Conversion funnel setup

#### Sprint 4.2: Referral System
- [ ] Unique referral codes
- [ ] Referral tracking
- [ ] Reward calculation
- [ ] Payout/credit system
- [ ] Leaderboard
- [ ] Social share buttons

**Deliverables:**
- Referral program live
- Viral loop hoạt động

---

### Phase 5: Polish & Launch (Tuần 11-12)

#### Sprint 5.1: Testing & Optimization
- [ ] Unit tests (core functions)
- [ ] Integration tests
- [ ] E2E tests (Playwright)
- [ ] Performance optimization
- [ ] SEO optimization
- [ ] Mobile responsive testing
- [ ] Browser compatibility
- [ ] Security audit

#### Sprint 5.2: Analytics & Monitoring
- [ ] Google Analytics 4
- [ ] Mixpanel/Amplitude
- [ ] Error tracking (Sentry)
- [ ] Performance monitoring (Firebase Performance)
- [ ] User feedback widget
- [ ] Admin dashboard (stats)

#### Sprint 5.3: Documentation & Launch
- [ ] User guide (Vietnamese)
- [ ] Video tutorials
- [ ] FAQ
- [ ] Terms of Service
- [ ] Privacy Policy
- [ ] Landing page optimization
- [ ] Beta testing
- [ ] Soft launch
- [ ] Marketing campaign
- [ ] **LAUNCH** 🚀

---

## 💰 ƯỚC TÍNH CHI PHÍ

### Chi phí hàng tháng (ước tính)

#### Firebase (Blaze Plan)
- **Free tier bao gồm:**
  - 50K reads/day
  - 20K writes/day
  - 10GB storage
  - 360MB Cloud Functions
  
- **Ước tính (1000 active users/month):**
  - Firestore reads/writes: $5-10
  - Storage (images): $5
  - Cloud Functions: $10-20
  - Hosting/CDN: $0 (free tier đủ)
  - **Total Firebase: ~$20-35/tháng**

#### Google Gemini 2.5 API ⭐
- **Gemini 2.5 Flash (meal generation):**
  - **FREE** 1500 requests/day
  - 0 VNĐ/tháng!
  
- **Gemini Vision (image analysis):**
  - **FREE** 1500 requests/day  
  - 0 VNĐ/tháng!
  
- **Total Gemini: ~$0/tháng** 🎉

**Lưu ý:** Nếu vượt quá free tier (rất khó với 1500/day), cost chỉ ~$0.001/request

#### Email Service (SendGrid)
- Free tier: 100 emails/day (3000/tháng)
- Essentials: $19.95 (50K emails/tháng)

#### Payment Processing
- Stripe: 3.4% + $0.50/transaction
- VNPay: ~2.5%/transaction

#### Domain & SSL
- Domain .vn: ~500K VNĐ/năm (~$20)
- SSL: Free (Firebase Hosting)

### Tổng chi phí vận hành (Với Gemini 2.5 FREE)
- **Giai đoạn đầu (<1000 users): ~$20-30/tháng** ✅ Giảm 60%!
- **Khi scale (5000 users): ~$50-100/tháng** ✅ Rất rẻ!

**So sánh:**
| Service | OpenAI | **Gemini 2.5** |
|---------|--------|----------------|
| AI Generation | $15/mo | **$0** ✅ |
| Image Analysis | $10/mo | **$0** ✅ |
| **Total AI Cost** | **$25/mo** | **$0/mo** 🎉 |

### Chi phí phát triển (nếu thuê dev)
- **Full-stack developer (VN): 20-30M VNĐ/tháng**
- **Timeline: 3 tháng = 60-90M VNĐ**

**Hoặc tự làm: 0 VNĐ + thời gian** 😄

---

## 🎨 UI/UX DESIGN CHECKLIST

### Màu sắc (Color Palette)
```css
Primary: #10B981 (Green - healthy, fresh)
Secondary: #F59E0B (Orange - appetite)
Accent: #6366F1 (Purple - premium)
Background: #F9FAFB (Light gray)
Text: #1F2937 (Dark gray)
```

### Typography
- Heading: Inter Bold / SVN-Poppins
- Body: Inter Regular
- Code: JetBrains Mono

### Key Pages Design

#### 1. Landing Page
```
- Hero section với CTA rõ ràng
- Feature highlights (6 boxes)
- Pricing comparison table
- Testimonials
- FAQ
- Footer with links
```

#### 2. Dashboard
```
┌────────────────────────────────────────┐
│ Sidebar   │  Main Content              │
│           │                            │
│ - Home    │  📊 Overview Stats         │
│ - Plans   │  - Total calories tracked  │
│ - Recipes │  - Meals created           │
│ - Calendar│  - Days streak             │
│ - Stats   │                            │
│           │  🍽️ Recent Meal Plans     │
│           │  [Card] [Card] [Card]      │
│           │                            │
│           │  📈 Weekly Progress Chart  │
└────────────────────────────────────────┘
```

#### 3. Meal Plan Generator
```
Step 1: Your Goal
- Lose weight / Gain weight / Maintain

Step 2: Personal Info
- Age, weight, height, activity level

Step 3: Preferences
- Dietary restrictions
- Disliked ingredients
- Number of meals/day

Step 4: Generate
[AI is thinking...] → Results
```

#### 4. Recipe Page
```
[Hero Image]
⭐ 4.8 (120 reviews) | ⏱️ 30 min | 👥 4 servings

Nutrition (per serving):
[Calories] [Protein] [Carbs] [Fat]

Ingredients:
☐ Item 1
☐ Item 2

Instructions:
1. Step 1
2. Step 2

Reviews:
[User reviews...]

Similar Recipes:
[Card] [Card] [Card]
```

### Mobile-First Design
- ✅ Responsive breakpoints: 320px, 768px, 1024px, 1440px
- ✅ Touch-friendly buttons (min 44px)
- ✅ Bottom navigation (mobile)
- ✅ Swipe gestures
- ✅ Fast loading (<3s)

---

## 🧪 TESTING STRATEGY

### Unit Tests
```javascript
// Example: Calorie calculation
test('calculateMealCalories returns correct total', () => {
  const meal = {
    ingredients: [
      { calories_per_100g: 300, amount: 100 },
      { calories_per_100g: 200, amount: 150 }
    ]
  };
  
  expect(calculateMealCalories(meal)).toBe(600);
});
```

### Integration Tests
- Firebase Auth flow
- Firestore CRUD operations
- Cloud Functions triggers
- Payment webhooks

### E2E Tests (Playwright)
```javascript
test('user can create meal plan', async ({ page }) => {
  await page.goto('/login');
  await page.fill('[name=email]', 'test@example.com');
  await page.fill('[name=password]', 'password');
  await page.click('button[type=submit]');
  
  await page.goto('/meal-plans/new');
  await page.click('text=Generate with AI');
  
  await expect(page.locator('.meal-plan-result')).toBeVisible();
});
```

### Performance Tests
- Lighthouse score >90
- First Contentful Paint <1.5s
- Time to Interactive <3s
- Firestore query <500ms

---

## 🚀 DEPLOYMENT CHECKLIST

### Pre-Launch
- [ ] All features tested
- [ ] No critical bugs
- [ ] SEO optimization
- [ ] Analytics setup
- [ ] Error tracking (Sentry)
- [ ] Backup strategy
- [ ] Security audit
- [ ] Legal pages (ToS, Privacy)
- [ ] Payment testing (sandbox)
- [ ] Email templates preview

### Firebase Deployment
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init

# Deploy
firebase deploy --only hosting
firebase deploy --only functions
firebase deploy --only firestore:rules
```

### Production Environment Variables
```env
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx

OPENAI_API_KEY=sk-xxx
SENDGRID_API_KEY=SG.xxx
STRIPE_SECRET_KEY=sk_live_xxx
```

### Post-Launch Monitoring
- Firebase Console (usage, errors)
- Google Analytics (traffic)
- Stripe Dashboard (revenue)
- Sentry (errors)
- User feedback

---

## 📈 MARKETING & GROWTH STRATEGY

### Pre-Launch (2 tuần trước)
1. **Landing page + waitlist**
   - Collect emails
   - Early bird discount (30% off)

2. **Content marketing**
   - Blog posts về dinh dưỡng
   - Video tutorials
   - Infographics

3. **Social media**
   - Facebook page
   - Instagram
   - TikTok
   - YouTube

### Launch Day
1. **Product Hunt launch**
2. **Email blast to waitlist**
3. **Facebook/Zalo groups** (dinh dưỡng, thể hình)
4. **Press release** (VnExpress, GenK)
5. **Influencer outreach** (HLV, nutritionist)

### Post-Launch
1. **SEO** (target keywords: "thực đơn giảm cân", "tính calo")
2. **Google Ads** (search ads)
3. **Facebook Ads** (retargeting)
4. **Referral program** (word-of-mouth)
5. **Partnership** (gyms, wellness centers)

### Metrics to Track
- 📊 Daily Active Users (DAU)
- 💰 Monthly Recurring Revenue (MRR)
- 📈 Conversion Rate (free → paid)
- 🔄 Churn Rate
- ⭐ Net Promoter Score (NPS)
- 📧 Email open/click rate

---

## ❓ FAQ & CONSIDERATIONS

### Q: Firebase có đủ mạnh để scale không?
**A:** Có! Firebase được Google xây dựng, scale tốt đến hàng triệu users. Airbnb, The New York Times, Duolingo đều dùng Firebase.

**Giới hạn cần lưu ý:**
- Firestore: max 1MB/document (đủ cho meal plan)
- Cloud Functions: timeout 9 phút (OK cho AI generation)
- Storage: unlimited

### Q: Chi phí AI có cao không?
**A:** **KHÔNG!** Với Gemini 2.5:
- 1500 requests/day = 45,000 requests/tháng **MIỄN PHÍ**
- Với 1000 users, trung bình 2 generations/user/tháng = 2000 requests
- **Cost: $0** ✅

**So sánh:**
| Provider | Cost/1000 requests | Cost/month (2000 req) |
|----------|-------------------|----------------------|
| OpenAI GPT-4 | $10 | $20 |
| OpenAI GPT-3.5 | $1 | $2 |
| **Gemini 2.5** | **$0** (free tier) | **$0** ✅ |

**Optimization:**
- Cache common meal plans → Giảm requests
- Giới hạn generations theo gói
- Free tier Gemini đủ cho 10,000+ users!

### Q: Làm sao để có 100+ công thức ban đầu?
**A:** 3 cách:
1. **Tự nhập** (recommend): Chất lượng cao, unique
2. **Web scraping**: Cooky.vn, MonngonVietnam (lưu ý bản quyền)
3. **AI generate**: GPT-4 tạo công thức → review lại

### Q: Phân tích ảnh món ăn có chính xác không?
**A:** Độ chính xác ~70-85%. Nên có disclaimer:
> "Kết quả chỉ mang tính tham khảo. Để chính xác nhất, vui lòng tính toán thủ công."

### Q: Cần bao nhiêu nguyên liệu trong DB?
**A:** 
- **Minimum**: 200 nguyên liệu phổ biến (đủ cho most recipes)
- **Ideal**: 500-1000 nguyên liệu
- Có thể crowdsource sau (user submit)

### Q: VNPay hay Stripe?
**A:**
- **VNPay**: Cho users Việt Nam (ATM, ví điện tử)
- **Stripe**: Quốc tế, UX tốt hơn
- **Recommend**: Tích hợp cả hai

### Q: Có nên làm mobile app không?
**A:** Phase 2 (sau khi web ổn định):
- **PWA first** (progressive web app) - dễ hơn, rẻ hơn
- **React Native** nếu cần native features
- **Flutter** nếu team biết Dart

### Q: Làm sao chống spam/abuse?
**A:**
- Rate limiting (Firebase Functions)
- reCAPTCHA v3 (signup, login)
- Email verification bắt buộc
- Giới hạn usage theo gói
- Ban hammer cho violators

---

## 🛠️ TOOLS & RESOURCES

### Development Tools
- **Code Editor**: VS Code + extensions (ESLint, Prettier, Tailwind)
- **Design**: Figma (UI/UX mockups)
- **Version Control**: Git + GitHub
- **Project Management**: Notion / Linear
- **Communication**: Slack / Discord

### Libraries & Packages (package.json)
```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    
    "firebase": "^10.7.0",
    "firebase-admin": "^12.0.0",
    "firebase-functions": "^4.5.0",
    
    "@google/generative-ai": "^0.1.3",
    
    "@stripe/stripe-js": "^2.2.0",
    "stripe": "^14.10.0",
    
    "jspdf": "^2.5.1",
    "jspdf-autotable": "^3.8.0",
    "qrcode": "^1.5.3",
    
    "recharts": "^2.10.0",
    "react-hook-form": "^7.49.0",
    "zod": "^3.22.0",
    
    "tailwindcss": "^3.4.0",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    
    "nanoid": "^5.0.4",
    "date-fns": "^3.0.0",
    "clsx": "^2.1.0",
    "lucide-react": "^0.303.0"
  },
  "devDependencies": {
    "typescript": "^5.3.0",
    "@types/react": "^18.2.0",
    "eslint": "^8.56.0",
    "prettier": "^3.1.0",
    "playwright": "^1.40.0"
  }
}
```

### Learning Resources
- **Firebase Docs**: https://firebase.google.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Google Gemini API**: https://ai.google.dev/tutorials
- **Tailwind UI**: https://tailwindui.com
- **Stripe Docs**: https://stripe.com/docs
- **SendGrid Docs**: https://docs.sendgrid.com

### API Keys cần thiết
```bash
# .env.local (Frontend)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_APP_URL=https://thucdonai.com

# .env (Cloud Functions)
GEMINI_API_KEY=  # Get FREE tại https://makersuite.google.com/app/apikey
SENDGRID_API_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
VNPAY_TMN_CODE=
VNPAY_HASH_SECRET=
```

---

## 🏗️ CẤU TRÚC PROJECT CHO AI AGENT

### File Structure (Next.js 14 + Firebase)

```
web-thuc-don-ai/
├── 📁 app/                          # Next.js 14 App Router
│   ├── 📁 (auth)/                   # Auth group
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── 📁 (dashboard)/              # Protected routes
│   │   ├── dashboard/
│   │   │   └── page.tsx             # User dashboard
│   │   ├── meal-plans/
│   │   │   ├── page.tsx             # List meal plans
│   │   │   ├── new/
│   │   │   │   └── page.tsx         # Create new meal plan (AI)
│   │   │   └── [id]/
│   │   │       ├── page.tsx         # View meal plan
│   │   │       └── edit/
│   │   │           └── page.tsx     # Edit meal plan
│   │   ├── calculator/
│   │   │   └── page.tsx             # Manual calorie calculator
│   │   ├── recipes/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── image-analysis/
│   │   │   └── page.tsx             # Upload & analyze food images
│   │   ├── profile/
│   │   │   └── page.tsx
│   │   ├── subscription/
│   │   │   └── page.tsx             # Upgrade plans
│   │   ├── referrals/
│   │   │   └── page.tsx             # Referral dashboard
│   │   └── layout.tsx               # Dashboard layout (sidebar)
│   │
│   ├── 📁 (public)/                 # Public routes
│   │   ├── p/
│   │   │   └── [slug]/
│   │   │       └── page.tsx         # Public meal plan view
│   │   ├── recipes/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── 📁 api/                      # API routes (Next.js)
│   │   ├── webhooks/
│   │   │   └── stripe/
│   │   │       └── route.ts         # Stripe webhook
│   │   └── health/
│   │       └── route.ts
│   │
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # Landing page
│   ├── globals.css
│   └── favicon.ico
│
├── 📁 components/                   # React components
│   ├── 📁 ui/                       # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── toast.tsx
│   │   └── ...
│   │
│   ├── 📁 auth/
│   │   ├── LoginForm.tsx
│   │   ├── SignupForm.tsx
│   │   ├── SocialLogin.tsx
│   │   └── ProtectedRoute.tsx
│   │
│   ├── 📁 meal-plan/
│   │   ├── MealPlanCard.tsx
│   │   ├── MealPlanGenerator.tsx    # AI form
│   │   ├── MealPlanView.tsx
│   │   ├── DayView.tsx
│   │   ├── MealCard.tsx
│   │   └── PDFExportButton.tsx
│   │
│   ├── 📁 calculator/
│   │   ├── IngredientSearch.tsx
│   │   ├── IngredientCard.tsx
│   │   ├── MealBuilder.tsx
│   │   ├── NutritionSummary.tsx
│   │   └── CalorieChart.tsx
│   │
│   ├── 📁 image-analysis/
│   │   ├── ImageUpload.tsx
│   │   ├── AnalysisResult.tsx
│   │   └── ImageHistory.tsx
│   │
│   ├── 📁 recipe/
│   │   ├── RecipeCard.tsx
│   │   ├── RecipeDetail.tsx
│   │   ├── IngredientsList.tsx
│   │   ├── InstructionSteps.tsx
│   │   └── RecipeReviews.tsx
│   │
│   ├── 📁 subscription/
│   │   ├── PricingCards.tsx
│   │   ├── SubscriptionStatus.tsx
│   │   └── UpgradeModal.tsx
│   │
│   ├── 📁 shared/
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorBoundary.tsx
│   │
│   └── 📁 referral/
│       ├── ReferralDashboard.tsx
│       ├── ReferralLink.tsx
│       └── ReferralStats.tsx
│
├── 📁 lib/                          # Utilities & configs
│   ├── firebase.ts                  # Firebase client config
│   ├── firestore.ts                 # Firestore helpers
│   ├── storage.ts                   # Firebase Storage helpers
│   ├── gemini.ts                    # Gemini AI client
│   ├── stripe.ts                    # Stripe client
│   ├── utils.ts                     # General utilities
│   ├── constants.ts                 # App constants
│   └── validations.ts               # Zod schemas
│
├── 📁 hooks/                        # Custom React hooks
│   ├── useAuth.ts                   # Authentication hook
│   ├── useMealPlans.ts              # Meal plans CRUD
│   ├── useRecipes.ts
│   ├── useSubscription.ts
│   ├── useImageAnalysis.ts
│   └── useToast.ts
│
├── 📁 types/                        # TypeScript types
│   ├── index.ts
│   ├── user.ts
│   ├── meal-plan.ts
│   ├── recipe.ts
│   ├── subscription.ts
│   └── nutrition.ts
│
├── 📁 functions/                    # Firebase Cloud Functions
│   ├── 📁 src/
│   │   ├── index.ts                 # Export all functions
│   │   │
│   │   ├── 📁 ai/
│   │   │   ├── generateMealPlan.ts  # Gemini meal generation
│   │   │   └── analyzeFoodImage.ts  # Gemini vision
│   │   │
│   │   ├── 📁 pdf/
│   │   │   └── generatePDF.ts       # jsPDF generation
│   │   │
│   │   ├── 📁 email/
│   │   │   ├── sendWelcomeEmail.ts
│   │   │   ├── sendOnboarding.ts
│   │   │   ├── sendTrialEnding.ts
│   │   │   └── sendUpgradeOffer.ts
│   │   │
│   │   ├── 📁 subscription/
│   │   │   ├── handleStripeWebhook.ts
│   │   │   ├── checkUsageLimits.ts
│   │   │   └── resetMonthlyUsage.ts  # Cron job
│   │   │
│   │   ├── 📁 social/
│   │   │   ├── addReview.ts
│   │   │   ├── markHelpful.ts
│   │   │   └── shareMealPlan.ts
│   │   │
│   │   ├── 📁 referral/
│   │   │   ├── applyReferralCode.ts
│   │   │   ├── onUserCreate.ts      # Auto trigger
│   │   │   └── onFirstPayment.ts    # Auto trigger
│   │   │
│   │   └── 📁 admin/
│   │       ├── seedRecipes.ts
│   │       ├── seedIngredients.ts
│   │       └── moderateReviews.ts
│   │
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
├── 📁 public/                       # Static files
│   ├── images/
│   │   ├── logo.svg
│   │   ├── hero-bg.jpg
│   │   └── placeholders/
│   ├── fonts/
│   └── icons/
│
├── 📁 data/                         # Seed data
│   ├── recipes.json                 # 100+ công thức
│   ├── ingredients.json             # 500+ nguyên liệu
│   └── email-templates/
│       ├── welcome.html
│       ├── onboarding-day-1.html
│       └── trial-ending.html
│
├── 📁 scripts/                      # Helper scripts
│   ├── seed-database.ts             # Seed Firestore
│   └── migrate.ts
│
├── .env.local                       # Environment variables
├── .env.example
├── .gitignore
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── firebase.json                    # Firebase config
├── .firebaserc
├── firestore.rules                  # Security rules
├── storage.rules
└── README.md
```

---

## 🚀 SETUP INSTRUCTIONS CHO AI AGENT

### Step 1: Initialize Project

```bash
# Create Next.js project
npx create-next-app@latest web-thuc-don-ai --typescript --tailwind --app --src-dir=false

cd web-thuc-don-ai

# Install dependencies
npm install firebase firebase-admin @google/generative-ai
npm install @stripe/stripe-js stripe
npm install jspdf jspdf-autotable qrcode
npm install react-hook-form zod @hookform/resolvers
npm install recharts date-fns nanoid clsx
npm install lucide-react class-variance-authority

# Install shadcn/ui
npx shadcn-ui@latest init
npx shadcn-ui@latest add button input card dialog dropdown-menu toast

# Dev dependencies
npm install -D @types/node @types/react @types/qrcode
```

### Step 2: Setup Firebase

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize Firebase project
firebase init

# Select:
# - Firestore
# - Functions (TypeScript)
# - Hosting
# - Storage

# Install functions dependencies
cd functions
npm install @google/generative-ai
npm install jspdf jspdf-autotable qrcode
npm install stripe
npm install @sendgrid/mail
cd ..
```

### Step 3: Environment Variables

Create `.env.local`:
```bash
# Firebase (Frontend)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=thuc-don-ai.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=thuc-don-ai
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=thuc-don-ai.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123

# Stripe (Frontend)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Create `functions/.env`:
```bash
# Gemini AI (FREE)
GEMINI_API_KEY=AIzaSy...  # Get at https://makersuite.google.com/app/apikey

# SendGrid Email
SENDGRID_API_KEY=SG.xxx...

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# VNPay (optional)
VNPAY_TMN_CODE=xxx
VNPAY_HASH_SECRET=xxx
```

### Step 4: Firebase Config Files

**firebase.json**
```json
{
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  },
  "functions": [
    {
      "source": "functions",
      "codebase": "default",
      "ignore": ["node_modules", ".git"],
      "predeploy": ["npm --prefix \"$RESOURCE_DIR\" run build"]
    }
  ],
  "hosting": {
    "public": "out",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  },
  "storage": {
    "rules": "storage.rules"
  }
}
```

**firestore.rules**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper functions
    function isAuth() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return isAuth() && request.auth.uid == userId;
    }
    
    function hasRole(role) {
      return isAuth() && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == role;
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if isAuth();
      allow write: if isOwner(userId);
    }
    
    // Recipes collection
    match /recipes/{recipeId} {
      allow read: if true;  // Public read
      allow write: if hasRole('admin');
    }
    
    // Ingredients collection
    match /ingredients/{ingredientId} {
      allow read: if true;  // Public read
      allow write: if hasRole('admin');
    }
    
    // Meal plans collection
    match /meal_plans/{mealPlanId} {
      allow read: if resource.data.is_public == true || isOwner(resource.data.user_id);
      allow create: if isAuth();
      allow update, delete: if isOwner(resource.data.user_id);
    }
    
    // Reviews collection
    match /reviews/{reviewId} {
      allow read: if resource.data.status == 'approved';
      allow create: if isAuth();
      allow update: if isOwner(resource.data.user_id);
    }
    
    // Referrals collection
    match /referrals/{referralId} {
      allow read: if isAuth() && (
        isOwner(resource.data.referrer_id) || 
        isOwner(resource.data.referee_id)
      );
      allow write: if false;  // Only via Cloud Functions
    }
  }
}
```

**storage.rules**
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // User avatars
    match /avatars/{userId}/{fileName} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId
                   && request.resource.size < 5 * 1024 * 1024  // Max 5MB
                   && request.resource.contentType.matches('image/.*');
    }
    
    // Food images
    match /food-images/{userId}/{fileName} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId
                   && request.resource.size < 10 * 1024 * 1024;  // Max 10MB
    }
    
    // Generated PDFs
    match /pdfs/{userId}/{fileName} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if false;  // Only via Cloud Functions
    }
  }
}
```

---

## 🤖 GEMINI AI PROMPTS CHO AI AGENT

### 1. Generate Meal Plan Prompt (Chi tiết)

```typescript
// lib/prompts/meal-plan.ts
export function getMealPlanPrompt(userProfile: UserProfile): string {
  return `
Bạn là chuyên gia dinh dưỡng và đầu bếp Việt Nam có 20 năm kinh nghiệm.

📊 THÔNG TIN KHÁCH HÀNG:
- Tuổi: ${userProfile.age}
- Giới tính: ${userProfile.gender}
- Cân nặng: ${userProfile.weight}kg
- Chiều cao: ${userProfile.height}cm
- Mức độ vận động: ${userProfile.activity_level}
- Mục tiêu: ${userProfile.goal}
- Calo mục tiêu: ${userProfile.target_calories} kcal/ngày
- Số bữa/ngày: ${userProfile.meals_per_day}
- Sở thích: ${userProfile.preferences.join(', ')}
- Dị ứng/Tránh: ${userProfile.allergies.join(', ')}
- Không thích: ${userProfile.disliked_ingredients.join(', ')}

🎯 YÊU CẦU:
1. Tạo thực đơn ${userProfile.duration || 7} ngày
2. Mỗi ngày có ${userProfile.meals_per_day} bữa
3. Tổng calo mỗi ngày: ${userProfile.target_calories} kcal (±100 kcal)
4. Cân bằng dinh dưỡng:
   - Protein: 20-30%
   - Carbs: 45-55%
   - Fat: 20-30%
5. Chỉ dùng món ăn Việt Nam (hoặc Á nếu cần)
6. Đa dạng món ăn (không lặp lại quá 2 lần/tuần)
7. Phù hợp sở thích và tránh dị ứng
8. Dễ nấu, nguyên liệu dễ tìm

📋 FORMAT TRẢLỜI (JSON):
{
  "meal_plan": {
    "name": "Tên thực đơn ngắn gọn",
    "description": "Mô tả 1-2 câu",
    "duration_days": ${userProfile.duration || 7},
    "target_calories": ${userProfile.target_calories},
    "days": [
      {
        "day_number": 1,
        "date": "2025-10-28",
        "meals": [
          {
            "meal_type": "breakfast",
            "recipe_name": "Tên món",
            "description": "Mô tả ngắn",
            "ingredients": [
              {
                "name": "Tên nguyên liệu",
                "amount": 100,
                "unit": "gram"
              }
            ],
            "instructions": [
              "Bước 1...",
              "Bước 2..."
            ],
            "nutrition": {
              "calories": 350,
              "protein": 15,
              "carbs": 45,
              "fat": 12,
              "fiber": 5
            },
            "prep_time": 10,
            "cook_time": 15,
            "difficulty": "easy"
          }
        ],
        "total_nutrition": {
          "calories": 1480,
          "protein": 95,
          "carbs": 150,
          "fat": 48
        }
      }
    ],
    "shopping_list": [
      {
        "ingredient": "Thịt gà",
        "total_amount": 500,
        "unit": "gram"
      }
    ],
    "tips": [
      "Lời khuyên 1",
      "Lời khuyên 2"
    ]
  }
}

⚠️ LƯU Ý QUAN TRỌNG:
- Chỉ trả về JSON, KHÔNG thêm markdown hay text khác
- Tính toán chính xác dinh dưỡng
- Realistic portions (phù hợp người Việt)
- Thực tế, dễ thực hiện
`;
}
```

### 2. Analyze Food Image Prompt

```typescript
// lib/prompts/food-analysis.ts
export const FOOD_ANALYSIS_PROMPT = `
Bạn là chuyên gia dinh dưỡng Việt Nam. Phân tích món ăn trong ảnh này một cách chi tiết và chính xác nhất.

📸 NHIỆM VỤ:
1. Nhận diện món ăn chính
2. Ước tính nguyên liệu và khối lượng
3. Tính toán dinh dưỡng
4. Đánh giá sức khỏe
5. Gợi ý điều chỉnh (nếu có)

📋 TRẢLỜI ĐÚNG FORMAT JSON SAU (KHÔNG thêm markdown):
{
  "dish_name": "Tên món ăn (tiếng Việt)",
  "dish_name_en": "Dish name (English)",
  "cuisine_type": "Vietnamese/Chinese/Western/Japanese/Korean/Thai/Other",
  "category": "Main Course/Soup/Dessert/Snack/Beverage/Salad",
  
  "ingredients": [
    {
      "name": "Tên nguyên liệu cụ thể",
      "estimated_amount": 100,
      "unit": "gram/ml/cái/muỗng",
      "confidence": 85
    }
  ],
  
  "nutrition": {
    "calories": 450,
    "protein": 25,
    "carbs": 50,
    "fat": 15,
    "fiber": 5,
    "sodium": 800,
    "sugar": 10
  },
  
  "portion_size": "1 người/2-3 người/4-6 người",
  "estimated_weight": 350,
  
  "confidence_score": 85,
  "health_score": 7,
  
  "dietary_tags": ["high-protein", "low-carb", "balanced", "vegetarian", "vegan", "keto-friendly", "paleo"],
  
  "cooking_method": "Luộc/Chiên/Nướng/Hấp/Xào/Kho/Nấu",
  
  "health_analysis": {
    "pros": ["Giàu protein", "Nhiều rau"],
    "cons": ["Hơi nhiều dầu mỡ"],
    "suggestions": ["Giảm dầu khi chế biến", "Thêm rau xanh"]
  },
  
  "similar_dishes": ["Món tương tự 1", "Món tương tự 2"],
  
  "notes": "Ghi chú đặc biệt nếu có (ví dụ: món ăn vùng miền, dịp lễ...)"
}

⚠️ YÊU CẦU:
- Ước tính CHÍNH XÁC nhất dựa trên hình ảnh
- Nếu không chắc chắn, hạ confidence_score
- Health score: 0-10 (10 là healthy nhất)
- Chỉ trả về JSON thuần, KHÔNG markdown
- Nếu không nhận diện được, trả về confidence_score < 50
`;
```

---

## 📝 NEXT STEPS FOR AI AGENT

### Priority Order (Làm theo thứ tự)

**PHASE 1: Foundation** (Day 1-3)
1. ✅ Setup project structure
2. ✅ Install all dependencies
3. ✅ Configure Firebase
4. ✅ Setup environment variables
5. ✅ Create basic layouts (root, auth, dashboard, public)

**PHASE 2: Authentication** (Day 4-5)
6. ✅ Implement Firebase Auth
7. ✅ Create login/signup forms
8. ✅ Add social login (Google, Facebook)
9. ✅ Protected routes
10. ✅ User profile management

**PHASE 3: Database & Seed Data** (Day 6-7)
11. ✅ Create Firestore collections
12. ✅ Seed recipes (100+)
13. ✅ Seed ingredients (500+)
14. ✅ Setup security rules

**PHASE 4: Core Features** (Day 8-15)
15. ✅ Manual calorie calculator
16. ✅ AI meal plan generator (Gemini)
17. ✅ Meal plan CRUD
18. ✅ Recipe browsing

**PHASE 5: Advanced Features** (Day 16-25)
19. ✅ Image analysis (Gemini Vision)
20. ✅ PDF export (jsPDF)
21. ✅ Share meal plans
22. ✅ Reviews & ratings

**PHASE 6: Subscription & Payment** (Day 26-30)
23. ✅ Pricing page
24. ✅ Stripe integration
25. ✅ Usage limits
26. ✅ Webhooks

**PHASE 7: Email & Referral** (Day 31-35)
27. ✅ Email automation (SendGrid)
28. ✅ Referral system
29. ✅ Notifications

**PHASE 8: Polish & Deploy** (Day 36-40)
30. ✅ Testing
31. ✅ SEO optimization
32. ✅ Deploy to Firebase Hosting
33. ✅ Launch! 🚀

---

## 🎯 READY TO CODE?

Với README này, AI Agent có thể:
✅ Hiểu rõ architecture
✅ Biết file structure cụ thể
✅ Có sẵn code examples
✅ Biết setup từng bước
✅ Có prompts chi tiết cho Gemini
✅ Biết priority của từng task

**Còn thiếu gì không? Giao cho team AI Agent ngay được! 🎉**

---

## 📞 CONTACT & QUESTIONS

Nếu có câu hỏi hoặc cần clarify gì thêm về:
- Technical implementation
- Feature specs
- Timeline adjustments
- Budget concerns

Hãy cho mình biết! Mình sẽ update document này theo feedback của bạn.

---

**Document Version**: 1.0
**Last Updated**: 2025-10-27
**Author**: AI Assistant (Cursor)
**Status**: Draft - Awaiting Client Review

---

## 🎯 TÓM TẮT EXECUTIVE SUMMARY

### Dự án: Web Thực Đơn AI
**Mục tiêu:** SaaS platform giúp users tạo thực đơn cá nhân hóa dựa trên AI

**USP (Unique Selling Points):**
1. ✅ AI-powered meal planning (tiết kiệm thời gian)
2. ✅ Database công thức Việt Nam (phù hợp khẩu vị)
3. ✅ Phân tích ảnh món ăn (công nghệ mới)
4. ✅ Phân quyền linh hoạt (phù hợp nhiều đối tượng)
5. ✅ Email automation (growth hack)

**Business Model:**
- Freemium (free tier + 3 paid tiers)
- MRR target: 50M VNĐ/tháng (sau 6 tháng)
- Break-even: ~500 paid users

**Tech Stack:** Next.js + Firebase + **Gemini 2.5 (FREE)** ⭐
**Timeline:** 10-12 tuần
**Total Investment:** 
- Dev cost: 60-90M VNĐ (nếu thuê) hoặc 0 VNĐ (tự làm)
- Running cost: **~$20-30/tháng** (Rất rẻ nhờ Gemini FREE!)

**Success Metrics:**
- 10,000 free users (month 6)
- 500 paid users (month 6)
- 10% conversion rate (free → paid)
- <5% churn rate

---

💚 **Let's build something amazing!** 🚀

