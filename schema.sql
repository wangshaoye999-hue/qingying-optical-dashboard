-- Create students table
CREATE TABLE IF NOT EXISTS students (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  gender text,
  birth_year integer,
  phone text,
  school text,
  grade text,
  is_first_glasses boolean DEFAULT false,
  has_pupil_dilation boolean DEFAULT false,
  is_favorite boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create detection_records table
CREATE TABLE IF NOT EXISTS detection_records (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  detection_date date DEFAULT CURRENT_DATE,
  va_right text,
  va_left text,
  prescription_right text,
  prescription_left text,
  notes text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
-- Note: You might want to add specific policies depending on your auth requirements
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE detection_records ENABLE ROW LEVEL SECURITY;

-- Create basic policies to allow all access for now (Anonymous allowed)
-- Warning: In a production app, you should restrict this to authenticated users
CREATE POLICY "Allow anonymous select on students" ON students FOR SELECT USING (true);
CREATE POLICY "Allow anonymous insert on students" ON students FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous update on students" ON students FOR UPDATE USING (true);

CREATE POLICY "Allow anonymous select on detection_records" ON detection_records FOR SELECT USING (true);
CREATE POLICY "Allow anonymous insert on detection_records" ON detection_records FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous update on detection_records" ON detection_records FOR UPDATE USING (true);
