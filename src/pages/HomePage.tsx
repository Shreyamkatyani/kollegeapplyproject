import { GraduationCap, ArrowRight } from 'lucide-react';

interface HomePageProps {
  onNavigate: (slug: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const universities = [
    {
      slug: 'manipal',
      name: 'Manipal Academy of Higher Education',
      location: 'Manipal, Karnataka',
      image: 'https://images.pexels.com/photos/159490/yale-university-landscape-universities-schools-159490.jpeg?auto=compress&cs=tinysrgb&w=600',
      tagline: 'Excellence in Education Since 1953',
    },
    {
      slug: 'bits-pilani',
      name: 'Birla Institute of Technology and Science',
      location: 'Pilani, Rajasthan',
      image: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=600',
      tagline: 'Innovation. Excellence. Leadership.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <GraduationCap className="text-blue-600" size={40} />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">University Portal</h1>
              <p className="text-gray-600 text-sm">Your Gateway to Premier Education</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Discover Top Private Universities
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Explore world-class institutions offering cutting-edge programs and exceptional career opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {universities.map((uni) => (
            <div
              key={uni.slug}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-48 sm:h-64">
                <img
                  src={uni.image}
                  alt={uni.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-sm sm:text-base mb-1">{uni.tagline}</p>
                  <h3 className="text-xl sm:text-2xl font-bold">{uni.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4 flex items-center gap-2">
                  <GraduationCap size={20} />
                  {uni.location}
                </p>
                <button
                  onClick={() => onNavigate(uni.slug)}
                  className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
                >
                  Explore Programs
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-xl shadow-lg p-8 sm:p-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Why Choose These Universities?
          </h3>
          <div className="grid sm:grid-cols-3 gap-8 mt-8">
            <div>
              <div className="text-4xl mb-3">🎓</div>
              <h4 className="font-bold text-gray-900 mb-2">NAAC Accredited</h4>
              <p className="text-gray-600 text-sm">Top-rated institutions with A++ and A grades</p>
            </div>
            <div>
              <div className="text-4xl mb-3">💼</div>
              <h4 className="font-bold text-gray-900 mb-2">95%+ Placements</h4>
              <p className="text-gray-600 text-sm">Strong industry connections and career support</p>
            </div>
            <div>
              <div className="text-4xl mb-3">🌍</div>
              <h4 className="font-bold text-gray-900 mb-2">Global Recognition</h4>
              <p className="text-gray-600 text-sm">Internationally recognized programs</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">© 2025 University Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
