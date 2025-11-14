/*
  # University Landing Pages Database Schema

  ## Overview
  This migration creates the database structure for a university landing page system
  with lead capture functionality.

  ## New Tables

  ### `universities`
  Stores information about universities featured on landing pages
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - University name
  - `slug` (text, unique) - URL-friendly identifier
  - `logo_url` (text) - University logo image URL
  - `overview` (text) - University description
  - `established_year` (integer) - Year of establishment
  - `location` (text) - University location
  - `accreditation` (text) - Accreditation details
  - `rankings` (jsonb) - Rankings data in JSON format
  - `facilities` (jsonb) - Array of facilities
  - `placement_stats` (jsonb) - Placement statistics
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ### `courses`
  Stores course information for each university
  - `id` (uuid, primary key) - Unique identifier
  - `university_id` (uuid, foreign key) - Reference to universities table
  - `name` (text) - Course name (e.g., "B.Tech Computer Science")
  - `duration` (text) - Course duration
  - `fee_range` (text) - Fee range display text
  - `min_fee` (integer) - Minimum fee amount
  - `max_fee` (integer) - Maximum fee amount
  - `eligibility` (text) - Eligibility criteria
  - `created_at` (timestamptz) - Record creation timestamp

  ### `leads`
  Stores lead form submissions
  - `id` (uuid, primary key) - Unique identifier
  - `university_slug` (text) - University identifier
  - `full_name` (text) - Lead's full name
  - `email` (text) - Lead's email address
  - `phone` (text) - Lead's 10-digit phone number
  - `state` (text) - Indian state
  - `course_interested` (text) - Course of interest
  - `intake_year` (text) - Preferred intake year
  - `consent_given` (boolean) - Privacy consent status
  - `pipedream_synced` (boolean) - Sync status with Pipedream
  - `created_at` (timestamptz) - Lead submission timestamp

  ## Security
  - Enable RLS on all tables
  - Public read access for universities and courses (for landing pages)
  - Insert access for leads table (for form submissions)
  - No update/delete access from public

  ## Indexes
  - Index on university slug for fast lookups
  - Index on lead email for duplicate checking
*/

CREATE TABLE IF NOT EXISTS universities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  logo_url text,
  overview text NOT NULL,
  established_year integer,
  location text NOT NULL,
  accreditation text,
  rankings jsonb DEFAULT '{}',
  facilities jsonb DEFAULT '[]',
  placement_stats jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  university_id uuid REFERENCES universities(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  duration text NOT NULL,
  fee_range text NOT NULL,
  min_fee integer NOT NULL,
  max_fee integer NOT NULL,
  eligibility text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  university_slug text NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  state text NOT NULL,
  course_interested text NOT NULL,
  intake_year text NOT NULL,
  consent_given boolean DEFAULT false,
  pipedream_synced boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_universities_slug ON universities(slug);
CREATE INDEX IF NOT EXISTS idx_courses_university_id ON courses(university_id);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);

ALTER TABLE universities ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view universities"
  ON universities FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view courses"
  ON courses FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert leads"
  ON leads FOR INSERT
  WITH CHECK (true);

INSERT INTO universities (name, slug, logo_url, overview, established_year, location, accreditation, rankings, facilities, placement_stats) VALUES
(
  'Manipal Academy of Higher Education',
  'manipal',
  'https://images.pexels.com/photos/159490/yale-university-landscape-universities-schools-159490.jpeg?auto=compress&cs=tinysrgb&w=200',
  'Manipal Academy of Higher Education (MAHE) is a prestigious private university known for its excellence in education, research, and innovation. With a legacy spanning over 70 years, MAHE offers world-class infrastructure and globally recognized programs across multiple disciplines.',
  1953,
  'Manipal, Karnataka',
  'NAAC A++ Grade, UGC Recognized',
  '{"NIRF": "Overall Rank 6 (2024)", "QS": "Asian University Rankings - 601-650"}',
  '["State-of-the-art laboratories", "Central library with 2 lakh+ books", "Sports complex", "On-campus hospital", "Hostel facilities", "Innovation centers", "International student support"]',
  '{"average_package": "₹7.5 LPA", "highest_package": "₹45 LPA", "top_recruiters": ["Microsoft", "Google", "Amazon", "Deloitte", "Accenture"], "placement_rate": "95%"}'
),
(
  'Birla Institute of Technology and Science',
  'bits-pilani',
  'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=200',
  'BITS Pilani is one of India''s premier private institutions, renowned for its rigorous academic programs and innovation-driven culture. With campuses across India and international collaborations, BITS Pilani has produced leaders in technology, business, and research.',
  1964,
  'Pilani, Rajasthan (Multi-campus)',
  'NAAC A Grade, Deemed University',
  '{"NIRF": "Overall Rank 30 (2024)", "QS": "World University Rankings - 1001-1200"}',
  '["Advanced research labs", "Digital library", "Entrepreneurship cell", "Cultural centers", "Gymnasium", "Alumni network hub", "International exchange programs"]',
  '{"average_package": "₹9 LPA", "highest_package": "₹60 LPA", "top_recruiters": ["Google", "Microsoft", "Amazon", "Goldman Sachs", "Oracle"], "placement_rate": "98%"}'
);

INSERT INTO courses (university_id, name, duration, fee_range, min_fee, max_fee, eligibility) VALUES
((SELECT id FROM universities WHERE slug = 'manipal'), 'B.Tech Computer Science', '4 Years', '₹15-18 Lakhs', 1500000, 1800000, '10+2 with Physics, Chemistry, Mathematics (60% aggregate)'),
((SELECT id FROM universities WHERE slug = 'manipal'), 'B.Tech Mechanical Engineering', '4 Years', '₹14-17 Lakhs', 1400000, 1700000, '10+2 with Physics, Chemistry, Mathematics (60% aggregate)'),
((SELECT id FROM universities WHERE slug = 'manipal'), 'MBA', '2 Years', '₹12-15 Lakhs', 1200000, 1500000, 'Bachelor''s degree with 50% marks, Valid CAT/MAT/XAT score'),
((SELECT id FROM universities WHERE slug = 'manipal'), 'BBA', '3 Years', '₹8-10 Lakhs', 800000, 1000000, '10+2 from recognized board (50% aggregate)'),
((SELECT id FROM universities WHERE slug = 'manipal'), 'M.Tech Data Science', '2 Years', '₹5-7 Lakhs', 500000, 700000, 'B.Tech/B.E. in relevant field (55% marks)'),

((SELECT id FROM universities WHERE slug = 'bits-pilani'), 'B.E. Computer Science', '4 Years', '₹18-22 Lakhs', 1800000, 2200000, '10+2 with Physics, Chemistry, Mathematics (75% aggregate), BITSAT qualified'),
((SELECT id FROM universities WHERE slug = 'bits-pilani'), 'B.E. Electronics & Communication', '4 Years', '₹18-22 Lakhs', 1800000, 2200000, '10+2 with Physics, Chemistry, Mathematics (75% aggregate), BITSAT qualified'),
((SELECT id FROM universities WHERE slug = 'bits-pilani'), 'M.Sc. Economics', '2 Years', '₹6-8 Lakhs', 600000, 800000, 'Bachelor''s degree with 60% marks'),
((SELECT id FROM universities WHERE slug = 'bits-pilani'), 'MBA', '2 Years', '₹14-18 Lakhs', 1400000, 1800000, 'Bachelor''s degree with 60% marks, Valid CAT/GMAT score'),
((SELECT id FROM universities WHERE slug = 'bits-pilani'), 'M.E. Software Engineering', '2 Years', '₹7-9 Lakhs', 700000, 900000, 'B.E./B.Tech. in relevant field (60% marks)');