import { FormData, Metrics } from "../components/HealthDashboard";

// Mifflin-St Jeor Equation for BMR calculation
export function calculateBMR(gender: "male" | "female", weight: number, height: number, age: number): number {
  if (gender === "male") {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

// U.S. Navy Method for Body Fat Percentage
export function calculateBodyFat(
  gender: "male" | "female", 
  height: number, 
  neck: number, 
  waist: number, 
  hip?: number
): number {
  if (gender === "male") {
    return 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450;
  } else {
    if (!hip) return 0;
    return 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height)) - 450;
  }
}

// BMI and Body Status calculation
export function calculateBMI(weight: number, height: number): number {
  return weight / Math.pow(height / 100, 2);
}

export function getBodyFatStatus(bodyFat: number, gender: "male" | "female"): string {
  if (gender === "male") {
    if (bodyFat >= 2 && bodyFat <= 5) return "Mỡ thiết yếu";
    if (bodyFat >= 6 && bodyFat <= 13) return "Vận động viên";
    if (bodyFat >= 14 && bodyFat <= 17) return "Thể hình/Thể dục";
    if (bodyFat >= 18 && bodyFat <= 24) return "Trung bình chấp nhận";
    if (bodyFat >= 25) return "Thừa cân/Béo phì";
    return "Mỡ thiết yếu"; // For values < 2%
  } else {
    if (bodyFat >= 10 && bodyFat <= 13) return "Mỡ thiết yếu";
    if (bodyFat >= 14 && bodyFat <= 20) return "Vận động viên";
    if (bodyFat >= 21 && bodyFat <= 24) return "Thể hình/Thể dục";
    if (bodyFat >= 25 && bodyFat <= 31) return "Trung bình chấp nhận";
    if (bodyFat >= 32) return "Thừa cân/Béo phì";
    return "Mỡ thiết yếu"; // For values < 10%
  }
}

// TDEE calculation (BMR * Activity Factor)
export function calculateTDEE(bmr: number, activityMultiplier: number): number {
  return bmr * activityMultiplier;
}

// Main calculation function
export function calculateMetrics(formData: FormData, activityMultiplier: number): Metrics {
  const bmr = calculateBMR(formData.gender, formData.weight, formData.height, formData.age);
  const bodyFat = calculateBodyFat(formData.gender, formData.height, formData.neck, formData.waist, formData.hip);
  const bmi = calculateBMI(formData.weight, formData.height);
  const bodyFatValue = Math.max(0, bodyFat); // Ensure non-negative
  const bodyStatus = getBodyFatStatus(bodyFatValue, formData.gender);
  const tdee = calculateTDEE(bmr, activityMultiplier);

  return {
    bmr,
    bodyFat: bodyFatValue,
    bodyStatus,
    tdee,
    targetCalories: 0, // Will be calculated in goal selection
  };
}