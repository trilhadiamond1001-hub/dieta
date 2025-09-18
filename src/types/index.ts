export type UserData = {
  weight: number;
  height: number;
  age: number;
  goal: string;
  activityLevel: string;
  mealTimes: string;
  gender: string;
};

export type SelectedFoods = {
  breakfast: string[];
  morningSnack: string[];
  lunch: string[];
  afternoonSnack: string[];
  dinner: string[];
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  payment_status: 'unpaid' | 'paid';
  diet_status: 'pending_payment' | 'pending_admin' | 'active';
  isLoggedIn: boolean;
  token: string;
  selected_plan?: string;
};

export type DietData = {
  diet_html: string;
  diet_online_url?: string;
  calories: number;
  created_at: string;
};