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
  }
};
