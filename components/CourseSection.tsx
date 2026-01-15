
import React from 'react';
import { Star, Clock, Users, PlayCircle } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'Advanced Web Development with React & Node.js',
    category: 'Development',
    price: '$89.99',
    originalPrice: '$120.00',
    rating: 4.8,
    students: '12k',
    duration: '24h 30m',
    lessons: 45,
    image: 'https://picsum.photos/seed/dev1/400/250'
  },
  {
    id: 2,
    title: 'Digital Marketing Masterclass: From Beginner to Pro',
    category: 'Marketing',
    price: '$49.99',
    originalPrice: '$99.00',
    rating: 4.9,
    students: '8k',
    duration: '18h 15m',
    lessons: 32,
    image: 'https://picsum.photos/seed/mark1/400/250'
  },
  {
    id: 3,
    title: 'Graphic Design Fundamentals: Color, Type & Layout',
    category: 'Design',
    price: '$59.99',
    originalPrice: '$85.00',
    rating: 4.7,
    students: '15k',
    duration: '12h 45m',
    lessons: 28,
    image: 'https://picsum.photos/seed/des1/400/250'
  }
];

const CourseSection: React.FC = () => {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-[#3f66f5] font-bold tracking-widest uppercase text-sm mb-3">Popular Courses</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">Pick A Course To Get Started</h3>
          </div>
          <button className="text-[#3f66f5] font-bold hover:underline flex items-center gap-2 text-lg">
            View All Courses
            <PlayCircle size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden aspect-video">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-[#3f66f5] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {course.category}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center text-yellow-400">
                    <Star size={16} fill="currentColor" />
                    <span className="ml-1 text-sm font-bold text-gray-700">{course.rating}</span>
                  </div>
                  <span className="text-gray-300">|</span>
                  <div className="flex items-center text-gray-500 gap-1 text-xs">
                    <Users size={14} />
                    <span>{course.students} Students</span>
                  </div>
                </div>

                <h4 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 leading-snug group-hover:text-[#3f66f5] transition-colors">
                  {course.title}
                </h4>

                <div className="flex items-center justify-between py-4 border-t border-gray-50">
                  <div className="flex items-center gap-3 text-gray-500 text-sm">
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{course.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-[#3f66f5]">{course.price}</span>
                    <span className="text-sm text-gray-400 line-through font-medium">{course.originalPrice}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseSection;
