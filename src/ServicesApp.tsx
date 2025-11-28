import { useState, useEffect } from 'react';
import Header from './components/Header';
import ServicesPage from './pages/ServicesPage';
import Footer from './components/Footer';

function ServicesApp() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId: number;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const updatePosition = () => {
      setMousePosition((prev) => ({
        x: prev.x + (targetX - prev.x) * 0.1,
        y: prev.y + (targetY - prev.y) * 0.1,
      }));
      rafId = requestAnimationFrame(updatePosition);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] relative overflow-hidden">
      {/* Vertical grid lines */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="h-full w-full grid grid-cols-12 gap-0">
          {[...Array(13)].map((_, i) => (
            <div key={i} className="border-r border-gray-800/40" />
          ))}
        </div>
      </div>

      {/* Scanline effect */}
      <div className="scanline" />

      {/* Main content */}
      <div className="relative z-10">
        <Header />
        <ServicesPage />
        <Footer />
      </div>

      {/* Mouse follower */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-[#60A5FA]/10 rounded-full blur-3xl"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transition: 'none',
            willChange: 'transform',
          }}
        />
      </div>
    </div>
  );
}

export default ServicesApp;
