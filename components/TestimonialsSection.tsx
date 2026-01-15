
import React from 'react';
import { Quote } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2 relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#40c6a3]/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 border-[12px] border-white shadow-2xl rounded-3xl overflow-hidden">
            <img src="https://picsum.photos/seed/learning/800/600" alt="Learning" className="w-full h-auto" />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-gray-50">
             <div className="w-12 h-12 bg-[#3f66f5] rounded-full flex items-center justify-center text-white font-bold text-xl">
               25k+
             </div>
             <div>
               <p className="text-sm font-bold text-gray-900">Happy Students</p>
               <p className="text-xs text-gray-500">Global Community</p>
             </div>
          </div>
        </div>

        <div className="lg:w-1/2">
          <Quote size={60} className="text-[#3f66f5]/10 mb-6" />
          <h2 className="text-[#3f66f5] font-bold tracking-widest uppercase text-sm mb-3">Our Testimonials</h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-8 leading-tight">What Our Students Say About Us</h3>
          
          <div className="bg-[#f8fafc] p-10 rounded-3xl border-l-4 border-[#3f66f5]">
            <p className="text-lg text-gray-700 italic leading-relaxed mb-8">
              "Aluno has completely changed how I approach learning. The courses are high quality, and the instructors are actually working in the industry. I landed my first dev job after completing the React path!"
            </p>
            <div className="flex items-center gap-4">
              <img src="https://picsum.photos/seed/stud1/60/60" alt="Student" className="w-14 h-14 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-gray-900">Alex Rivers</h4>
                <p className="text-sm text-gray-500">Frontend Developer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
