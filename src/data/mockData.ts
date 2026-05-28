import type {
  ActivityItem,
  AnalyticsPoint,
  BodyMetric,
  DashboardMetric,
  Exercise,
  Goal,
  Meal,
  NutritionDay,
  ProgressPicture,
  QuickAction,
  RingMetric,
  UserProfile,
  Workout,
} from '../types/domain';

export const userProfile: UserProfile = {
  id: 'user-1',
  name: 'Kira',
  handle: '@personal-os',
  avatarInitials: 'K',
  level: 'Life OS Architect',
  streakDays: 18,
  bodyWeightKg: 82.4,
  goalWeightKg: 78,
  calorieTarget: 2500,
  proteinTarget: 180,
  waterTargetLiters: 4,
};

export const ringMetrics: RingMetric[] = [
  { id: 'calories', label: 'Calories', value: 1800, target: 2500, unit: 'kcal', accent: '#f97316' },
  { id: 'protein', label: 'Protein', value: 128, target: 180, unit: 'g', accent: '#fb923c' },
  { id: 'water', label: 'Water', value: 2.7, target: 4, unit: 'L', accent: '#fbbf24' },
  { id: 'goals', label: 'Goals', value: 6, target: 9, unit: 'done', accent: '#fde68a' },
  { id: 'workouts', label: 'Workout', value: 4, target: 5, unit: 'week', accent: '#fdba74' },
];

export const dashboardMetrics: DashboardMetric[] = [
  { id: 'volume', label: 'Weekly Volume', value: 42480, unit: 'kg', trend: '+8.4% vs last week', accent: 'from-orange-400 to-amber-200' },
  { id: 'consistency', label: 'Consistency', value: 87, unit: '%', trend: '18 day streak active', accent: 'from-amber-300 to-orange-500' },
  { id: 'calories-left', label: 'Calories Left', value: 700, unit: 'kcal', trend: 'on pace for target', accent: 'from-zinc-100 to-orange-300' },
  { id: 'focus', label: 'Deep Work', value: 142, unit: 'min', trend: '2 blocks completed', accent: 'from-orange-200 to-stone-100' },
];

export const exercises: Exercise[] = [
  { id: 'ex-1', name: 'Barbell Bench Press', muscleGroup: 'Chest', equipment: 'Barbell' },
  { id: 'ex-2', name: 'Weighted Pull-Up', muscleGroup: 'Back', equipment: 'Bodyweight' },
  { id: 'ex-3', name: 'Back Squat', muscleGroup: 'Legs', equipment: 'Barbell' },
  { id: 'ex-4', name: 'Romanian Deadlift', muscleGroup: 'Posterior Chain', equipment: 'Barbell' },
];

export const workouts: Workout[] = [
  {
    id: 'workout-1',
    name: 'Upper Power',
    date: '2026-05-27',
    durationMinutes: 74,
    caloriesBurned: 520,
    totalVolumeKg: 12840,
    completedExercises: 6,
    exercises: exercises.slice(0, 2),
    sets: [
      { id: 'set-1', exerciseId: 'ex-1', reps: 6, weightKg: 110, rpe: 8 },
      { id: 'set-2', exerciseId: 'ex-2', reps: 8, weightKg: 24, rpe: 8 },
    ],
  },
  {
    id: 'workout-2',
    name: 'Lower Strength',
    date: '2026-05-25',
    durationMinutes: 82,
    caloriesBurned: 640,
    totalVolumeKg: 16820,
    completedExercises: 5,
    exercises: exercises.slice(2),
    sets: [
      { id: 'set-3', exerciseId: 'ex-3', reps: 5, weightKg: 150, rpe: 8.5 },
      { id: 'set-4', exerciseId: 'ex-4', reps: 8, weightKg: 130, rpe: 8 },
    ],
  },
  {
    id: 'workout-3',
    name: 'Hypertrophy Flow',
    date: '2026-05-23',
    durationMinutes: 68,
    caloriesBurned: 470,
    totalVolumeKg: 12820,
    completedExercises: 7,
    exercises,
    sets: [],
  },
];

export const meals: Meal[] = [
  {
    id: 'meal-1',
    name: 'Morning Fuel',
    time: '08:10',
    calories: 520,
    protein: 42,
    carbs: 56,
    fats: 14,
    foods: [{ id: 'food-1', name: 'Greek Yogurt Bowl', servingSize: '1 bowl', calories: 520, protein: 42, carbs: 56, fats: 14, favorite: true }],
  },
  {
    id: 'meal-2',
    name: 'Performance Lunch',
    time: '13:00',
    calories: 760,
    protein: 58,
    carbs: 88,
    fats: 18,
    foods: [{ id: 'food-2', name: 'Chicken Rice Plate', servingSize: '420g', calories: 760, protein: 58, carbs: 88, fats: 18, favorite: true }],
  },
  {
    id: 'meal-3',
    name: 'Pre-Training Stack',
    time: '16:45',
    calories: 280,
    protein: 26,
    carbs: 36,
    fats: 3,
    foods: [{ id: 'food-3', name: 'Protein + Banana', servingSize: '1 shake', calories: 280, protein: 26, carbs: 36, fats: 3 }],
  },
];

export const nutritionToday: NutritionDay = {
  id: 'nutrition-1',
  date: '2026-05-27',
  calorieTarget: 2500,
  caloriesConsumed: 1800,
  proteinTarget: 180,
  proteinConsumed: 128,
  carbTarget: 275,
  carbsConsumed: 210,
  fatTarget: 75,
  fatsConsumed: 48,
  waterTargetLiters: 4,
  waterConsumedLiters: 2.7,
  meals,
};

export const goals: Goal[] = [
  { id: 'goal-1', title: 'Complete Upper Power workout', category: 'fitness', status: 'active', priority: 'high', progress: 80, targetDate: '2026-05-27', recurrence: 'weekly', sortOrder: 1, streakDays: 4 },
  { id: 'goal-2', title: 'Hit 180g protein', category: 'nutrition', status: 'active', priority: 'high', progress: 71, targetDate: '2026-05-27', recurrence: 'daily', sortOrder: 2, streakDays: 11 },
  { id: 'goal-3', title: 'Two hours deep work', category: 'productivity', status: 'completed', priority: 'critical', progress: 100, targetDate: '2026-05-27', recurrence: 'weekday', sortOrder: 3, streakDays: 18 },
  { id: 'goal-4', title: 'Upload progress photo', category: 'fitness', status: 'planned', priority: 'medium', progress: 0, targetDate: '2026-05-29', recurrence: 'weekly', sortOrder: 4 },
  { id: 'goal-5', title: 'Weekly review and reset', category: 'life', status: 'planned', priority: 'medium', progress: 25, targetDate: '2026-05-31', recurrence: 'weekly', sortOrder: 5 },
  { id: 'goal-6', title: 'Evening mobility protocol', category: 'recovery', status: 'active', priority: 'medium', progress: 40, targetDate: '2026-05-27', recurrence: 'daily', sortOrder: 6, streakDays: 6 },
];

export const progressPictures: ProgressPicture[] = [
  { id: 'photo-1', date: '2026-05-27', bodyWeightKg: 82.4, notes: 'Cut phase check-in, shoulders sharper.', phase: 'cut', favorite: true, gradient: 'from-orange-500/40 via-stone-900 to-black', tags: ['front', 'check-in'] },
  { id: 'photo-2', date: '2026-05-13', bodyWeightKg: 83.1, notes: 'Midweek lighting comparison.', phase: 'cut', favorite: false, gradient: 'from-amber-400/30 via-zinc-900 to-black', tags: ['side'] },
  { id: 'photo-3', date: '2026-04-29', bodyWeightKg: 84.0, notes: 'Baseline for current block.', phase: 'maintenance', favorite: true, gradient: 'from-stone-200/20 via-orange-950 to-black', tags: ['baseline'] },
];

export const bodyMetrics: BodyMetric[] = [
  { date: 'Apr 29', weightKg: 84.0, bodyFatPercent: 16.8, waistCm: 84 },
  { date: 'May 06', weightKg: 83.6, bodyFatPercent: 16.4, waistCm: 83.4 },
  { date: 'May 13', weightKg: 83.1, bodyFatPercent: 16.1, waistCm: 82.8 },
  { date: 'May 20', weightKg: 82.7, bodyFatPercent: 15.8, waistCm: 82.1 },
  { date: 'May 27', weightKg: 82.4, bodyFatPercent: 15.5, waistCm: 81.7 },
];

export const analyticsSeries: AnalyticsPoint[] = [
  { label: 'Mon', calories: 2320, protein: 174, volume: 10400, goals: 78, weight: 82.9 },
  { label: 'Tue', calories: 2480, protein: 182, volume: 0, goals: 86, weight: 82.8 },
  { label: 'Wed', calories: 2260, protein: 169, volume: 12840, goals: 92, weight: 82.6 },
  { label: 'Thu', calories: 2540, protein: 188, volume: 0, goals: 74, weight: 82.7 },
  { label: 'Fri', calories: 2380, protein: 181, volume: 16820, goals: 89, weight: 82.5 },
  { label: 'Sat', calories: 2610, protein: 176, volume: 3200, goals: 68, weight: 82.4 },
  { label: 'Sun', calories: 2410, protein: 180, volume: 9240, goals: 94, weight: 82.4 },
];

export const recentActivity: ActivityItem[] = [
  { id: 'activity-1', type: 'workout', title: 'Upper Power logged', detail: '12,840 kg volume · 74 min', time: '18:42' },
  { id: 'activity-2', type: 'meal', title: 'Performance Lunch', detail: '760 kcal · 58g protein', time: '13:00' },
  { id: 'activity-3', type: 'goal', title: 'Deep work completed', detail: '2 focus blocks finished', time: '11:20' },
  { id: 'activity-4', type: 'water', title: 'Hydration update', detail: '2.7L / 4L complete', time: '10:30' },
  { id: 'activity-5', type: 'photo', title: 'Progress check-in ready', detail: 'Next photo scheduled Friday', time: '08:05' },
];

export const quickActions: QuickAction[] = [
  { id: 'meal', label: 'Add meal', description: 'Log calories and macros' },
  { id: 'workout', label: 'Start workout', description: 'Open today\'s training plan' },
  { id: 'photo', label: 'Upload photo', description: 'Add progress check-in' },
  { id: 'goal', label: 'Create goal', description: 'Capture a new objective' },
  { id: 'water', label: 'Add water', description: 'Update hydration ring' },
];
