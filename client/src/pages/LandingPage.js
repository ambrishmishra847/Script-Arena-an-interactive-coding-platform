import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthModal from '../components/AuthModal';

const LandingPage = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const secondSectionRef = useRef(null);
  const navigate = useNavigate();

  const scrollToOptions = () => {
    secondSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGuestLogin = () => {
    localStorage.setItem('token', 'guest-token');
    navigate('/dashboard');
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <div className="min-h-screen flex items-center justify-center">
        <div className="container mx-auto flex flex-col md:flex-row items-center px-6">
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
              Script<span className="text-cyan-400">-Arena</span>
            </h1>
            <p className="text-lg text-gray-400 mb-8">
              Your ultimate playground to master algorithms, solve challenges, and forge your coding path.
            </p>
            <button
              onClick={scrollToOptions}
              className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105"
            >
              Get Started
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="w-full max-w-md rounded-lg overflow-hidden shadow-2xl shadow-cyan-500/20">
              <video
                src="https://www.youtube.com/watch?v=mOFoh9FUR8w"
                type="video/mp4"
                autoPlay loop muted playsInline className="w-full h-full object-cover"
              ></video>
            </div>
          </div>
        </div>
      </div>

      <div ref={secondSectionRef} className="min-h-screen flex flex-col items-center justify-center bg-gray-900">
        <h2 className="text-4xl font-bold mb-12">Join the Arena</h2>
        <div className="flex flex-col md:flex-row gap-8">
          <button onClick={handleGuestLogin} className="bg-gray-800 border border-gray-700 hover:bg-gray-700 text-white font-bold py-4 px-12 rounded-lg text-xl transition duration-300">
            Continue as Guest
          </button>
          <button onClick={() => setShowAuthModal(true)} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 px-12 rounded-lg text-xl transition duration-300">
            Login or Sign Up
          </button>
        </div>
      </div>
      <AuthModal showModal={showAuthModal} setShowModal={setShowAuthModal} />
    </div>
  );
};

export default LandingPage;