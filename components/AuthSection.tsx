import React from 'react';
import { MoveRight } from 'lucide-react';

const AuthSection: React.FC = () => {
  return (
    <section className="bg-white py-[140px] px-4 md:px-10 lg:px-20 xl:px-32">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        
        {/* Login Column */}
        <div className="auth-box">
          <h1 className="font-['Manrope']">Welcome back!</h1>
          <p className="italic-text">Your email address will not be published. Required fields are marked *</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Email or Username *</label>
              <input 
                type="text" 
                placeholder="you@example.com" 
                className="form-control-aluno"
              />
            </div>

            <div className="form-group">
              <label>Password *</label>
              <input 
                type="password" 
                placeholder="Password" 
                className="form-control-aluno"
              />
            </div>

            <div className="flex items-center justify-between mb-8">
              <label className="flex items-center gap-3 cursor-pointer select-none mb-0">
                <input type="checkbox" className="form-check-input-aluno" />
                <span className="text-[#63667D] font-medium text-[15px]">Remember Me</span>
              </label>
              <a href="#" className="link-aluno text-[15px]">Forgot password?</a>
            </div>

            <button className="default-btn mb-10">
              Log In
              <MoveRight size={20} strokeWidth={3} />
            </button>
          </form>

          <p className="text-[16px] text-[#63667D] font-medium font-['Inter']">
            Don't have an account? <a href="#" className="link-aluno">Create one.</a>
          </p>
        </div>

        {/* Register Column */}
        <div className="auth-box">
          <h2 className="font-['Manrope']">Get Started with Aluno - It's Free</h2>
          <p className="italic-text">Your email address will not be published. Required fields are marked *</p>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>User Name *</label>
              <input 
                type="text" 
                placeholder="John_Doe" 
                className="form-control-aluno"
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input 
                type="email" 
                placeholder="you@example.com" 
                className="form-control-aluno"
              />
            </div>

            <div className="form-group">
              <label>Create Password *</label>
              <input 
                type="password" 
                placeholder="Enter Password" 
                className="form-control-aluno"
              />
            </div>

            <div className="form-group">
              <label>Confirm Password *</label>
              <input 
                type="password" 
                placeholder="Confirm Password" 
                className="form-control-aluno"
              />
            </div>

            <div className="flex items-start gap-4 mb-8">
              <input type="checkbox" id="terms" className="mt-1.5 form-check-input-aluno" />
              <label htmlFor="terms" className="text-[14px] text-[#63667D] font-medium leading-relaxed select-none cursor-pointer mb-0">
                I agree to the <a href="#" className="link-aluno">Terms & Conditions</a> & <a href="#" className="link-aluno">Privacy Policy</a>
              </label>
            </div>

            <button className="default-btn mb-10">
              Create Account
              <MoveRight size={20} strokeWidth={3} />
            </button>
          </form>

          <p className="text-[16px] text-[#63667D] font-medium font-['Inter']">
            Already have an account? <a href="#" className="link-aluno">Log in here.</a>
          </p>
        </div>

      </div>
    </section>
  );
};

export default AuthSection;