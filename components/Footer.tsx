
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a2238] text-white pt-20 pb-10 px-4 md:px-8 lg:px-24">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        
        <div>
          <div className="flex items-center gap-2 mb-8 cursor-pointer group">
            <div className="w-8 h-8 bg-[#3f66f5] rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
            </div>
            <span className="text-2xl font-bold tracking-tight">Aluno</span>
          </div>
          <p className="text-gray-400 leading-relaxed mb-8 text-[15px]">
            Empowering lifelong learners through expert-led courses and a global community of curious minds.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
              <a key={idx} href="#" className="w-11 h-11 bg-white/5 hover:bg-[#3f66f5] rounded-lg flex items-center justify-center transition-all duration-300">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-8">Quick Links</h4>
          <ul className="space-y-4 text-gray-400 text-[15px]">
            {['About Us', 'Our Courses', 'Instructors', 'Pricing Plan', 'Terms of Service'].map(link => (
              <li key={link}><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-8">Support</h4>
          <ul className="space-y-4 text-gray-400 text-[15px]">
            {['Documentation', 'FAQs', 'Help Center', 'Privacy Policy', 'Cookie Policy'].map(link => (
              <li key={link}><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-8">Newsletter</h4>
          <p className="text-gray-400 mb-6 text-[15px]">Subscribe to get the latest updates and course offers.</p>
          <div className="relative group">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="w-full bg-white/5 border border-white/10 rounded-lg py-4 px-5 focus:outline-none focus:border-[#3f66f5] transition-colors"
            />
            <button className="absolute right-2 top-2 w-11 h-11 bg-[#3f66f5] rounded-md flex items-center justify-center hover:bg-[#3451c7] transition-all active:scale-95 shadow-md shadow-[#3f66f5]/20">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-[14px]">
        <p>© 2024 Aluno. All rights reserved.</p>
        <div className="flex gap-8 font-medium">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Security</a>
          <a href="#" className="hover:text-white transition-colors">Status</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
