
import React from 'react';

const instructors = [
  { name: 'Sarah Jenkins', role: 'UI/UX Designer', avatar: 'https://picsum.photos/seed/sarah/150/150' },
  { name: 'David Miller', role: 'Software Engineer', avatar: 'https://picsum.photos/seed/david/150/150' },
  { name: 'Emma Wilson', role: 'Marketing Expert', avatar: 'https://picsum.photos/seed/emma/150/150' },
  { name: 'James Anderson', role: 'Data Scientist', avatar: 'https://picsum.photos/seed/james/150/150' }
];

const InstructorSection: React.FC = () => {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-[#3f66f5] font-bold tracking-widest uppercase text-sm mb-3">Expert Instructors</h2>
        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Learn From The Best</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {instructors.map((inst, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
              <img src={inst.avatar} alt={inst.name} className="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-4 border-[#3f66f5]/10" />
              <h4 className="text-xl font-bold text-gray-900 mb-1">{inst.name}</h4>
              <p className="text-[#3f66f5] font-medium text-sm">{inst.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstructorSection;
