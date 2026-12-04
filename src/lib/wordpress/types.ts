export interface Envelope<T> { success: boolean; data: T; message?: string; code?: string; meta?: { page: number; total: number; total_pages: number; per_page: number } }
export interface Tokens { access_token: string; refresh_token: string; expires_in: number }
export interface Student { id: number; email: string; display_name: string; first_name: string; last_name: string; other_names?: string; phone?: string; country?: string; city?: string; avatar_url?: string; roles?: string[] }
export interface Course { id: number; title: string; slug: string; short_description: string; description: string; objectives: string; prerequisites: string; target_audience: string; cover_url: string | null; level: string; language: string; duration_minutes: number; course_type: 'free' | 'paid'; regular_price: string | null; sale_price: string | null; currency_code: string; public_course: boolean; author_id: number }
export interface Enrollment { id: number; course_id: number; status: string; course_title?: string }
export interface CourseProgress { course_id: number; percentage: number | string; status: string; completed_lessons?: number; total_lessons?: number }
export interface Lesson { id: number; title: string; content: string; progress_status?: string; video?: { url?: string | null; provider?: string }; video_url?: string; resources?: Resource[]; quizzes?: { id: number; title: string }[] }
export interface Resource { id: number; title: string; resource_type: string; attachment_url?: string; external_url?: string }
export interface Curriculum { course_id: number; modules: { id: number; title: string; chapters: { id: number; title: string; lessons: Lesson[] }[] }[] }
export interface CalendarEvent { id: number; title: string; course_id: number; starts_at: string; ends_at: string; timezone: string; description?: string; join_url?: string }
export interface Notification { id: number; title: string; message?: string; read_at?: string; created_at: string }
export interface Certificate { id: number; course_id: number; certificate_number?: string; verification_code?: string; issued_at?: string; status: string }
