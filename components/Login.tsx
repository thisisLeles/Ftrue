
import React from 'react';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-[#0a0b1e] min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4 max-w-md">
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-8 shadow-2xl shadow-cyan-500/10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white">Login</h1>
            <p className="text-gray-400 mt-2">Access your ForeignTrue account.</p>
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
                  autoComplete="current-password"
                  required
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-[#00f0ff] focus:outline-none transition-all"
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-[#00f0ff] bg-gray-700 border-gray-600 rounded focus:ring-[#00f0ff]" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">Remember me</label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-medium text-[#00f0ff] hover:text-cyan-400 transition-colors duration-300">Forgot your password?</a>
              </div>
            </div>
            <div>
              <button
                type="submit"
                className="w-full py-3 px-6 rounded-lg font-semibold transition-colors bg-[#00f0ff] text-black hover:bg-opacity-90"
              >
                Sign in
              </button>
            </div>
          </form>
          <p className="mt-6 text-center text-sm text-gray-400">
            Not a member?{' '}
            <Link to="/register" className="font-medium text-[#00f0ff] hover:text-cyan-400 transition-colors duration-300">
              Register now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
