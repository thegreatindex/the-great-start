export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type GoalStatus = 'planned' | 'active' | 'completed';
export type GoalCategory = 'fitness' | 'nutrition' | 'productivity' | 'life' | 'recovery';
export type Recurrence = 'none' | 'daily' | 'weekly' | 'weekday';
export type Phase = 'bulk' | 'cut' | 'maintenance';

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  avatarInitials: string;
  level: string;
  streakDays: number;
  bodyWeightKg: number;
  goalWeightKg: number;
  calorieTarget: number;
  proteinTarget: number;
  waterTargetLiters: number;
}

export interface DashboardMetric {
  id: string;
  label: string;
  value: number;
  target?: number;
  unit: string;
  trend: string;
  accent: string;
}

export interface RingMetric {
  id: string;
  label: string;
  value: number;
  target: number;
  unit: string;
  accent: string;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  equipment: string;
  notes?: string;
}

export interface WorkoutSet {
  id: string;
  exerciseId: string;
  reps: number;
  weightKg: number;
  rpe?: number;
  notes?: string;
}

export interface Workout {
  id: string;
  name: string;
  date: string;
  durationMinutes: number;
  caloriesBurned: number;
  totalVolumeKg: number;
  completedExercises: number;
  exercises: Exercise[];
  sets: WorkoutSet[];
}

export interface Food {
  id: string;
  name: string;
  servingSize: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  favorite?: boolean;
}

export interface Meal {
  id: string;
  name: string;
  time: string;
  foods: Food[];
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface NutritionDay {
  id: string;
  date: string;
  calorieTarget: number;
  caloriesConsumed: number;
  proteinTarget: number;
  proteinConsumed: number;
  carbTarget: number;
  carbsConsumed: number;
  fatTarget: number;
  fatsConsumed: number;
  waterTargetLiters: number;
  waterConsumedLiters: number;
  meals: Meal[];
}

export interface Goal {
  id: string;
  title: string;
  category: GoalCategory;
  status: GoalStatus;
  priority: Priority;
  progress: number;
  targetDate: string;
  recurrence: Recurrence;
  sortOrder: number;
  streakDays?: number;
  parentGoalId?: string;
}

export interface ProgressPicture {
  id: string;
  date: string;
  bodyWeightKg: number;
  notes: string;
  phase: Phase;
  favorite: boolean;
  gradient: string;
  tags: string[];
}

export interface BodyMetric {
  date: string;
  weightKg: number;
  bodyFatPercent: number;
  waistCm: number;
}

export interface AnalyticsPoint {
  label: string;
  calories: number;
  protein: number;
  volume: number;
  goals: number;
  weight: number;
}

export interface ActivityItem {
  id: string;
  type: 'workout' | 'meal' | 'goal' | 'photo' | 'water';
  title: string;
  detail: string;
  time: string;
}

export interface QuickAction {
  id: string;
  label: string;
  description: string;
}
