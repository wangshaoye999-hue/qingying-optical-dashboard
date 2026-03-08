import { supabase } from '../lib/supabase';

export interface Student {
  id?: string;
  name: string;
  gender: string;
  birth_year: number;
  phone: string;
  school: string;
  grade: string;
  is_first_glasses: boolean;
  has_pupil_dilation: boolean;
  is_favorite?: boolean;
  created_at?: string;
}

export interface DetectionRecord {
  id?: string;
  student_id: string;
  detection_date: string;
  va_right: string;
  va_left: string;
  prescription_right: string;
  prescription_left: string;
  notes: string;
  created_at?: string;
}

export interface DashboardStats {
  totalStudents: number;
  todayDetections: number;
  schoolDistribution: {
    name: string;
    count: number;
    percentage: number;
  }[];
}

export const studentService = {
  async getStudents(searchQuery: string = '') {
    let query = supabase
      .from('students')
      .select('*')
      .order('created_at', { ascending: false });

    if (searchQuery) {
      query = query.or(`name.ilike.%${searchQuery}%,phone.ilike.%${searchQuery}%`);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  async getStudentById(id: string) {
    const { data, error } = await supabase
      .from('students')
      .select('*, detection_records(*)')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  async createStudent(student: Omit<Student, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('students')
      .insert([student])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateStudent(id: string, updates: Partial<Student>) {
    const { data, error } = await supabase
      .from('students')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async addDetectionRecord(record: Omit<DetectionRecord, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('detection_records')
      .insert([record])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getDashboardStats(): Promise<DashboardStats> {
    // Get total students
    const { count: totalStudents, error: studentsError } = await supabase
      .from('students')
      .select('*', { count: 'exact', head: true });

    if (studentsError) throw studentsError;

    // Get today's detections
    const today = new Date().toISOString().split('T')[0];
    const { count: todayDetections, error: detectionsError } = await supabase
      .from('detection_records')
      .select('*', { count: 'exact', head: true })
      .eq('detection_date', today);

    if (detectionsError) throw detectionsError;

    // Get school distribution
    const { data: schoolData, error: schoolError } = await supabase
      .from('students')
      .select('school');

    if (schoolError) throw schoolError;

    const schoolCounts: Record<string, number> = {};
    schoolData?.forEach(s => {
      if (s.school) {
        schoolCounts[s.school] = (schoolCounts[s.school] || 0) + 1;
      }
    });

    const totalCount = schoolData?.length || 0;
    const schoolDistribution = Object.entries(schoolCounts)
      .map(([name, count]) => ({
        name,
        count,
        percentage: totalCount > 0 ? Math.round((count / totalCount) * 100) : 0
      }))
      .sort((a, b) => b.count - a.count);

    return {
      totalStudents: totalStudents || 0,
      todayDetections: todayDetections || 0,
      schoolDistribution
    };
  },

  async getFavoriteStudents() {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .eq('is_favorite', true)
      .order('name', { ascending: true });

    if (error) throw error;
    return data;
  },

  async toggleFavorite(id: string, isFavorite: boolean) {
    const { data, error } = await supabase
      .from('students')
      .update({ is_favorite: isFavorite })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async createStudentWithRecord(student: Omit<Student, 'id' | 'created_at'>, record: Omit<DetectionRecord, 'id' | 'student_id' | 'created_at'>) {
    // 1. Create student
    const { data: studentData, error: studentError } = await supabase
      .from('students')
      .insert([student])
      .select()
      .single();

    if (studentError) throw studentError;

    // 2. Create initial detection record
    const { data: recordData, error: recordError } = await supabase
      .from('detection_records')
      .insert([{
        ...record,
        student_id: studentData.id
      }])
      .select()
      .single();

    if (recordError) throw recordError;

    return { student: studentData, record: recordData };
  },

  async updateDetectionRecord(id: string, updates: Partial<DetectionRecord>) {
    const { data, error } = await supabase
      .from('detection_records')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteDetectionRecord(id: string) {
    const { error } = await supabase
      .from('detection_records')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};
