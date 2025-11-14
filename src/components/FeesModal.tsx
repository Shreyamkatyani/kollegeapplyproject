import { X } from 'lucide-react';
import { type Course } from '../lib/api';

interface FeesModalProps {
  courses: Course[];
  universityName: string;
  onClose: () => void;
  onApply: () => void;
}

export default function FeesModal({ courses, universityName, onClose, onApply }: FeesModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Course Fee Structure</h2>
            <p className="text-sm text-gray-600 mt-1">{universityName}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">Course Name</th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">Duration</th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">Fee Range</th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">Eligibility</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course.id} className="hover:bg-gray-50 transition">
                    <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">{course.name}</td>
                    <td className="border border-gray-200 px-4 py-3 text-gray-700">{course.duration}</td>
                    <td className="border border-gray-200 px-4 py-3 text-gray-700 font-semibold">{course.fee_range}</td>
                    <td className="border border-gray-200 px-4 py-3 text-gray-600 text-sm">{course.eligibility}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong>Note:</strong> Fee ranges are approximate and may vary based on course specialization, scholarships, and other factors. Contact us for detailed information.
            </p>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={onApply}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Apply Now
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
