export interface BaseRow {
  id: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface ProfileRow extends BaseRow {
  display_name: string;
  handle: string;
  avatar_url?: string | null;
  body_weight_kg: number;
  goal_weight_kg: number;
  calorie_target: number;
  protein_target_g: number;
  water_target_liters: number;
  timezone: string;
}

export interface ExerciseRow extends BaseRow {
  name: string;
  muscle_group: string;
  equipment_type: string;
  notes?: string | null;
}

export interface WorkoutRow extends BaseRow {
  name: string;
  started_at: string;
  ended_at?: string | null;
  duration_minutes: number;
  total_volume_kg: number;
  calories_burned: number;
}

export interface WorkoutSetRow extends BaseRow {
  workout_id: string;
  exercise_id: string;
  set_index: number;
  reps: number;
  weight_kg: number;
  rpe?: number | null;
  notes?: string | null;
}

export interface FoodRow extends BaseRow {
  name: string;
  serving_size: string;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fats_g: number;
  is_favorite: boolean;
}

export interface FoodLogRow extends BaseRow {
  food_id: string;
  meal_name: string;
  logged_at: string;
  servings: number;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fats_g: number;
}

export interface GoalRow extends BaseRow {
  title: string;
  category: string;
  status: string;
  priority: string;
  progress: number;
  target_date: string;
  recurrence: string;
  sort_order: number;
  parent_goal_id?: string | null;
}

export interface GoalProgressRow extends BaseRow {
  goal_id: string;
  completed_at?: string | null;
  progress_delta: number;
  note?: string | null;
}

export interface ProgressPhotoRow extends BaseRow {
  storage_path: string;
  taken_at: string;
  body_weight_kg: number;
  notes?: string | null;
  phase: string;
  tags: string[];
  is_favorite: boolean;
}

export interface AnalyticsSnapshotRow extends BaseRow {
  snapshot_date: string;
  calories_adherence: number;
  workout_consistency: number;
  habit_completion: number;
  training_volume_kg: number;
  body_weight_kg: number;
}

export interface StreakRow extends BaseRow {
  streak_type: string;
  current_count: number;
  best_count: number;
  last_completed_on: string;
}

export interface DatabaseTables {
  profiles: ProfileRow;
  exercises: ExerciseRow;
  workouts: WorkoutRow;
  workout_sets: WorkoutSetRow;
  foods: FoodRow;
  food_logs: FoodLogRow;
  goals: GoalRow;
  goal_progress: GoalProgressRow;
  progress_photos: ProgressPhotoRow;
  analytics_snapshots: AnalyticsSnapshotRow;
  streaks: StreakRow;
}
