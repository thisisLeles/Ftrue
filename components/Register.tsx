
import React from 'react';
import { Link } from 'react-router-dom';

const Register: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-[#0a0b1e] min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4 max-w-md">
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-8 shadow-2xl shadow-pink-500/10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white">Create an Account</h1>
            <p className="text-gray-400 mt-2">Join ForeignTrue and secure your assets.</p>
          </div>
          <form className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email address</label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-[#00f0ff] focus:outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label htmlFor="password"className="block text-sm font-medium text-gray-300">Password</label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-[#00f0ff] focus:outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label htmlFor="confirm-password"className="block text-sm font-medium text-gray-300">Confirm Password</label>
              <div className="mt-1">
                <input
                  id="confirm-password"
                  name="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-[#00f0ff] focus:outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <button
                type="submit"
                className="w-full py-3 px-6 rounded-lg font-semibold transition-colors bg-[#00f0ff] text-black hover:bg-opacity-90"
              >
                Create Account
              </button>
            </div>
          </form>
          <p className="mt-6 text-center text-sm text-gray-400">
            Already a member?{' '}
            <Link to="/login" className="font-medium text-[#00f0ff] hover:text-cyan-400 transition-colors duration-300">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
