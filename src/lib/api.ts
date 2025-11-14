import { supabase } from './supabase';

export interface University {
  id: string;
  name: string;
  slug: string;
  logo_url: string;
  overview: string;
  established_year: number;
  location: string;
  accreditation: string;
  rankings: Record<string, string>;
  facilities: string[];
  placement_stats: {
    average_package: string;
    highest_package: string;
    top_recruiters: string[];
    placement_rate: string;
  };
}

export interface Course {
  id: string;
  university_id: string;
  name: string;
  duration: string;
  fee_range: string;
  min_fee: number;
  max_fee: number;
  eligibility: string;
}

export interface LeadFormData {
  university_slug: string;
  full_name: string;
  email: string;
  phone: string;
  state: string;
  course_interested: string;
  intake_year: string;
  consent_given: boolean;
}

export const api = {
  async getUniversityBySlug(slug: string): Promise<University | null> {
    const { data, error } = await supabase
      .from('universities')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async getCoursesByUniversity(universityId: string): Promise<Course[]> {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('university_id', universityId)
      .order('name');

    if (error) throw error;
    return data || [];
  },

  async submitLead(leadData: LeadFormData): Promise<void> {
    const { error } = await supabase
      .from('leads')
      .insert([leadData]);

    if (error) throw error;

    const webhookUrl = import.meta.env.VITE_PIPEDREAM_WEBHOOK_URL;
    if (webhookUrl && webhookUrl !== 'https://your-pipedream-endpoint.m.pipedream.net') {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(leadData),
        });
      } catch (webhookError) {
        console.error('Pipedream webhook failed:', webhookError);
      }
    }
  },

  async getAllUniversities(): Promise<{ data: University[] }> {
    const universities: University[] = [
      {
        id: '1',
        name: 'Manipal Academy of Higher Education',
        slug: 'manipal',
        logo_url: 'https://images.pexels.com/photos/159490/yale-university-landscape-universities-schools-159490.jpeg?auto=compress&cs=tinysrgb&w=200',
        overview: 'Manipal Academy of Higher Education (MAHE) is a prestigious private university known for its excellence in education, research, and innovation.',
        established_year: 1953,
        location: 'Manipal, Karnataka',
        accreditation: 'NAAC A++ Grade, UGC Recognized',
        rankings: { NIRF: 'Overall Rank 6 (2024)', QS: 'Asian University Rankings - 601-650' },
        facilities: ['State-of-the-art laboratories', 'Central library with 2 lakh+ books', 'Sports complex'],
        placement_stats: {
          average_package: '₹7.5 LPA',
          highest_package: '₹45 LPA',
          top_recruiters: ['Microsoft', 'Google', 'Amazon'],
          placement_rate: '95%',
        },
      },
      {
        id: '2',
        name: 'Birla Institute of Technology and Science',
        slug: 'bits-pilani',
        logo_url: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=200',
        overview: 'BITS Pilani is one of India\'s premier private institutions, renowned for its rigorous academic programs.',
        established_year: 1964,
        location: 'Pilani, Rajasthan',
        accreditation: 'NAAC A Grade, Deemed University',
        rankings: { NIRF: 'Overall Rank 30 (2024)' },
        facilities: ['Advanced research labs', 'Digital library', 'Entrepreneurship cell'],
        placement_stats: {
          average_package: '₹9 LPA',
          highest_package: '₹60 LPA',
          top_recruiters: ['Google', 'Microsoft', 'Amazon'],
          placement_rate: '98%',
        },
      },
    ];
    return Promise.resolve({ data: universities });
  },

  async getAllCourses(): Promise<{ data: Course[] }> {
    return Promise.resolve({
      data: [
        { id: '1', university_id: '1', name: 'B.Tech Computer Science', duration: '4 Years', fee_range: '₹15-18 Lakhs', min_fee: 1500000, max_fee: 1800000, eligibility: '10+2 with PCM' },
        { id: '2', university_id: '1', name: 'MBA', duration: '2 Years', fee_range: '₹12-15 Lakhs', min_fee: 1200000, max_fee: 1500000, eligibility: 'Bachelor\'s degree' },
        { id: '3', university_id: '2', name: 'B.E. Computer Science', duration: '4 Years', fee_range: '₹18-22 Lakhs', min_fee: 1800000, max_fee: 2200000, eligibility: '10+2 with PCM, BITSAT' },
        { id: '4', university_id: '2', name: 'MBA', duration: '2 Years', fee_range: '₹14-18 Lakhs', min_fee: 1400000, max_fee: 1800000, eligibility: 'Bachelor\'s degree, CAT/GMAT' },
      ],
    });
  },
};
