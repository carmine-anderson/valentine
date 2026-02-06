import { useState } from 'react';
import LandingPage from './components/LandingPage';
import HeroSection from './components/HeroSection';
import GallerySection from './components/GallerySection';
import QuestionSection from './components/QuestionSection';
import SuccessSection from './components/SuccessSection';
import FollowUpQuestion from './components/FollowUpQuestion';
import OhPage from './components/OhPage';
import LoveYouPage from './components/LoveYouPage';
import FinalPage from './components/FinalPage';
import Footer from './components/Footer';
import HeartRain from './components/HeartRain';

function App() {
  const [currentSection, setCurrentSection] = useState('landing'); // 'landing', 'hero', 'gallery', 'question', 'success', 'followup', 'oh', 'loveyou', 'final'
  const [showHeartRain, setShowHeartRain] = useState(false);

  const handleOpenLetter = () => {
    setCurrentSection('hero');
  };

  const handleContinueToGallery = () => {
    setCurrentSection('gallery');
  };

  const handleContinueToQuestion = () => {
    setCurrentSection('question');
  };

  const handleYesClick = () => {
    setCurrentSection('success');
    setShowHeartRain(true);
  };

  const handleContinueToFollowUp = () => {
    setCurrentSection('followup');
  };

  const handleFollowUpAnswer = (answer) => {
    console.log('Follow-up answer:', answer);
    if (answer === 'yes') {
      setCurrentSection('oh');
    } else if (answer === 'no') {
      setCurrentSection('loveyou');
    }
  };

  const handleGoBack = () => {
    setCurrentSection('followup');
  };

  const handleContinueToFinal = () => {
    setCurrentSection('final');
  };

  const handleStartOver = () => {
    setCurrentSection('landing');
    setShowHeartRain(false);
  };

  // Show final page
  if (currentSection === 'final') {
    return (
      <div className="min-h-screen">
        <main className="max-w-7xl mx-auto px-4 py-8">
          <FinalPage onStartOver={handleStartOver} />
        </main>
        
        <Footer />
      </div>
    );
  }

  // Show "This is why I love you" page
  if (currentSection === 'loveyou') {
    return (
      <div className="min-h-screen">
        <main className="max-w-7xl mx-auto px-4 py-8">
          <LoveYouPage onContinue={handleContinueToFinal} />
        </main>
        
        <Footer />
      </div>
    );
  }

  // Show "oh..." page
  if (currentSection === 'oh') {
    return (
      <div className="min-h-screen">
        <main className="max-w-7xl mx-auto px-4 py-8">
          <OhPage onReset={handleGoBack} />
        </main>
        
        <Footer />
      </div>
    );
  }

  // Show follow-up question page
  if (currentSection === 'followup') {
    return (
      <div className="min-h-screen">
        <main className="max-w-7xl mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
          <FollowUpQuestion onAnswerClick={handleFollowUpAnswer} />
        </main>
        
        <Footer />
      </div>
    );
  }

  // Show success page as a completely separate view
  if (currentSection === 'success') {
    return (
      <div className="min-h-screen">
        <HeartRain isActive={showHeartRain} />
        
        <main className="max-w-7xl mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
          <SuccessSection onContinue={handleContinueToFollowUp} />
        </main>
        
        <Footer />
      </div>
    );
  }

  // Show landing page
  if (currentSection === 'landing') {
    return (
      <div className="min-h-screen">
        <main className="max-w-7xl mx-auto">
          <LandingPage onOpenLetter={handleOpenLetter} />
        </main>
      </div>
    );
  }

  // Show hero section with continue button
  if (currentSection === 'hero') {
    return (
      <div className="min-h-screen">
        <main className="max-w-7xl mx-auto px-4 py-8 animate-fadeIn flex flex-col items-center justify-center min-h-screen">
          <HeroSection />
          <button
            onClick={handleContinueToGallery}
            className="mt-8 font-poppins text-xl md:text-2xl font-semibold py-4 px-12 border-0 rounded-full cursor-pointer transition-all duration-300 shadow-lg uppercase tracking-wide bg-gradient-to-br from-primary-pink to-pink-600 text-white hover:scale-110 hover:shadow-2xl hover:shadow-pink-600/40 active:scale-95 focus:outline-primary-pink focus:outline-offset-4 focus:outline-2 animate-scaleIn"
          >
            Continue 💕
          </button>
        </main>
        
        <Footer />
      </div>
    );
  }

  // Show gallery section with continue button
  if (currentSection === 'gallery') {
    return (
      <div className="min-h-screen">
        <main className="max-w-7xl mx-auto px-4 py-8 animate-fadeIn">
          <GallerySection />
          <div className="text-center mt-12">
            <button
              onClick={handleContinueToQuestion}
              className="font-poppins text-xl md:text-2xl font-semibold py-4 px-12 border-0 rounded-full cursor-pointer transition-all duration-300 shadow-lg uppercase tracking-wide bg-gradient-to-br from-primary-pink to-pink-600 text-white hover:scale-110 hover:shadow-2xl hover:shadow-pink-600/40 active:scale-95 focus:outline-primary-pink focus:outline-offset-4 focus:outline-2 animate-scaleIn"
            >
              Continue 💕
            </button>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  }

  // Show question section
  if (currentSection === 'question') {
    return (
      <div className="min-h-screen">
        <main className="max-w-7xl mx-auto px-4 py-8 animate-fadeIn flex items-center justify-center min-h-screen">
          <QuestionSection onYesClick={handleYesClick} />
        </main>
        
        <Footer />
      </div>
    );
  }

  return null;
}

export default App;
