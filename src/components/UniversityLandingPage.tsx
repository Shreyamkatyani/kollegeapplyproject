import { useState, useEffect } from 'react';
import { GraduationCap, MapPin, Award, Building2, TrendingUp, Users, CheckCircle, Download } from 'lucide-react';
import { api, type University, type Course } from '../lib/api';
import LeadForm from './LeadForm';
import FeesModal from './FeesModal';

interface UniversityLandingPageProps {
  slug: string;
}

export default function UniversityLandingPage({ slug }: UniversityLandingPageProps) {
  const [university, setUniversity] = useState<University | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [showFeesModal, setShowFeesModal] = useState(false);
  const [formType, setFormType] = useState<'apply' | 'brochure' | 'fees'>('apply');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [uniData] = await Promise.all([
          api.getUniversityBySlug(slug),
        ]);

        if (uniData) {
          setUniversity(uniData);
          const coursesData = await api.getCoursesByUniversity(uniData.id);
          setCourses(coursesData);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  const openForm = (type: 'apply' | 'brochure' | 'fees') => {
    setFormType(type);
    setShowLeadForm(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!university) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">University not found</h1>
          <p className="mt-2 text-gray-600">The requested university could not be loaded.</p>
        </div>
      </div>
    );
  }

  const courseNames = courses.map(c => c.name);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <GraduationCap className="text-blue-600" size={32} />
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{university.name}</h1>
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              <button
                onClick={() => setShowFeesModal(true)}
                className="px-4 sm:px-6 py-2 bg-white border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition text-sm sm:text-base"
              >
                Check Fees
              </button>
              <button
                onClick={() => openForm('brochure')}
                className="px-4 sm:px-6 py-2 bg-white border-2 border-green-600 text-green-600 rounded-lg font-semibold hover:bg-green-50 transition text-sm sm:text-base"
              >
                <Download className="inline mr-1" size={18} />
                Brochure
              </button>
              <button
                onClick={() => openForm('apply')}
                className="px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-sm sm:text-base"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="relative h-64 sm:h-80 lg:h-96 bg-gradient-to-r from-blue-600 to-blue-800">
        <img
          src={university.logo_url}
          alt={university.name}
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">{university.name}</h2>
            <p className="text-lg sm:text-xl mb-6">{university.location}</p>
            <button
              onClick={() => openForm('apply')}
              className="px-8 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 transition text-base sm:text-lg"
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm text-center">
            <Building2 className="mx-auto text-blue-600 mb-2" size={32} />
            <p className="text-xs sm:text-sm text-gray-600">Established</p>
            <p className="text-lg sm:text-2xl font-bold text-gray-900">{university.established_year}</p>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm text-center">
            <Award className="mx-auto text-blue-600 mb-2" size={32} />
            <p className="text-xs sm:text-sm text-gray-600">NAAC Rating</p>
            <p className="text-lg sm:text-2xl font-bold text-gray-900">{university.accreditation.includes('A++') ? 'A++' : 'A'}</p>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm text-center">
            <TrendingUp className="mx-auto text-blue-600 mb-2" size={32} />
            <p className="text-xs sm:text-sm text-gray-600">Placement Rate</p>
            <p className="text-lg sm:text-2xl font-bold text-gray-900">{university.placement_stats.placement_rate}</p>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm text-center">
            <Users className="mx-auto text-blue-600 mb-2" size={32} />
            <p className="text-xs sm:text-sm text-gray-600">Avg Package</p>
            <p className="text-lg sm:text-2xl font-bold text-gray-900">{university.placement_stats.average_package}</p>
          </div>
        </div>

        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">About {university.name}</h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">{university.overview}</p>
          </div>
        </section>

        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Popular Courses</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {courses.map((course) => (
                <div key={course.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <h3 className="font-bold text-gray-900 mb-2">{course.name}</h3>
                  <p className="text-sm text-gray-600 mb-1">Duration: {course.duration}</p>
                  <p className="text-lg font-bold text-blue-600 mb-3">{course.fee_range}</p>
                  <button
                    onClick={() => openForm('apply')}
                    className="w-full py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-sm"
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Rankings & Accreditation</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {Object.entries(university.rankings).map(([key, value]) => (
                <div key={key} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <Award className="text-blue-600 flex-shrink-0" size={24} />
                  <div>
                    <p className="font-semibold text-gray-900">{key}</p>
                    <p className="text-gray-700">{value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-gray-700"><strong>Accreditation:</strong> {university.accreditation}</p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">World-Class Facilities</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {university.facilities.map((facility, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <p className="text-gray-700">{facility}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Placement Highlights</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-600 mb-2">Average Package</p>
                <p className="text-3xl font-bold text-blue-600">{university.placement_stats.average_package}</p>
              </div>
              <div>
                <p className="text-gray-600 mb-2">Highest Package</p>
                <p className="text-3xl font-bold text-green-600">{university.placement_stats.highest_package}</p>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-gray-600 mb-3 font-semibold">Top Recruiters:</p>
              <div className="flex flex-wrap gap-2">
                {university.placement_stats.top_recruiters.map((recruiter, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium"
                  >
                    {recruiter}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-lg p-8 sm:p-12 text-center text-white">
          <h2 className="text-2xl sm:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-lg sm:text-xl mb-8 opacity-90">Join thousands of successful alumni and shape your future today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => openForm('apply')}
              className="px-8 py-4 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 transition text-lg"
            >
              Apply Now
            </button>
            <button
              onClick={() => openForm('brochure')}
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold hover:bg-white hover:text-blue-600 transition text-lg"
            >
              Download Brochure
            </button>
          </div>
        </section>
      </div>

      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin size={20} />
            <p>{university.location}</p>
          </div>
          <p className="text-gray-400 text-sm">© 2025 {university.name}. All rights reserved.</p>
        </div>
      </footer>

      {showLeadForm && (
        <LeadForm
          universitySlug={slug}
          courses={courseNames}
          onClose={() => setShowLeadForm(false)}
          formType={formType}
        />
      )}

      {showFeesModal && (
        <FeesModal
          courses={courses}
          universityName={university.name}
          onClose={() => setShowFeesModal(false)}
          onApply={() => {
            setShowFeesModal(false);
            openForm('apply');
          }}
        />
      )}
    </div>
  );
}
