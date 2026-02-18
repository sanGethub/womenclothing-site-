
import React, { useState, useEffect } from 'react';
import { ANNOUNCEMENTS } from '../constants';

const AnnouncementBar: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-stone-900 text-white py-2 overflow-hidden h-10 relative">
      <div className="container mx-auto px-4 flex justify-center items-center h-full">
        <p className="text-xs uppercase tracking-[0.2em] font-medium announcement-slide">
          {ANNOUNCEMENTS[currentIndex].text}
        </p>
      </div>
    </div>
  );
};

export default AnnouncementBar;
