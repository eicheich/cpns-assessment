export type ExperienceLevel =
  | "belum_pernah"
  | "pernah_mengikuti"
  | "sedang_aktif";

export type LearningPriority = "TWK" | "TIU" | "TKP" | "belum_tahu";

export type DailyStudyMinutes = 15 | 30 | 60 | 90;

export type PreparationPeriod =
  | "kurang_2_minggu"
  | "2_4_minggu"
  | "1_2_bulan"
  | "lebih_2_bulan";

export type BudgetOption = 0 | 30000 | 60000 | 100000;

export interface DiagnosticAnswers {
  twk?: string;
  tiu?: string;
  tkp?: string;
}

export interface DiagnosticScores {
  twk_correct: boolean;
  tiu_correct: boolean;
  tkp_correct: boolean;
  total_correct: number;
  total_questions: number;
  note: string;
}

export interface AssessmentInput {
  experience: ExperienceLevel;
  learning_priority: LearningPriority;
  daily_study_minutes: DailyStudyMinutes;
  preparation_period: PreparationPeriod;
  budget: BudgetOption;
  diagnostic_answers?: DiagnosticAnswers;
}

export interface PackageFeatures {
  answer_explanations: boolean;
  performance_analysis: "Basic" | "Detailed";
  targeted_practice: boolean;
  highlights: string[];
}

export interface TryoutPackage {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  tryout_count: number;
  access_days: number;
  features: PackageFeatures;
  is_active: boolean;
  created_at?: string;
}

export interface WeeklyPlanItem {
  day: number;
  focus: "TWK" | "TIU" | "TKP" | "Evaluasi";
  activity: string;
  duration_minutes: number;
}

export interface AIStudyResult {
  profile_summary: string;
  learning_priority_explanation: string;
  study_strategy: string;
  weekly_plan: WeeklyPlanItem[];
  recommendation_explanation: string;
  free_alternative: string;
  disclaimer: string;
}

export interface DailyAllocation {
  TWK: number;
  TIU: number;
  TKP: number;
}

export interface AssessmentResponse {
  assessment_id: string | null;
  persisted: boolean;
  generation_method: "ai" | "fallback";
  is_self_reported_only: boolean;
  primary_priority: "TWK" | "TIU" | "TKP" | "Seimbang";
  daily_allocation: DailyAllocation;
  recommended_package: TryoutPackage | null;
  recommendation_reason: string;
  contributing_factors: string[];
  diagnostic_scores: DiagnosticScores | null;
  study_plan: AIStudyResult;
}

export interface OrderInput {
  package_id: string;
  assessment_id?: string | null;
  email: string;
}

export interface OrderResponse {
  order_id: string | null;
  persisted: boolean;
  package_name: string;
  amount: number;
  status: string;
  message: string;
}
