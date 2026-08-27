import React, { useState } from 'react';
import { Maximize2, Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Badge } from '../ui/Badge';

export const ImageGallery = ({ images = [], badge, className }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  const activeImage = images[activeIndex] || images[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800';

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {/* Main Image Frame */}
      <div
        className="relative w-full aspect-square sm:aspect-[4/3] rounded-3xl bg-white border border-slate-200/80 overflow-hidden shadow-xs group cursor-crosshair select-none"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        {/* Badge Overlay */}
        {badge && (
          <div className="absolute top-4 left-4 z-10">
            <Badge variant="primary" size="md">
              <Sparkles className="w-3 h-3 mr-1" />
              {badge}
            </Badge>
          </div>
        )}

        {/* Regular Main Image */}
        <img
          src={activeImage}
          alt="Product detail"
          className={cn(
            'w-full h-full object-cover object-center transition-transform duration-200',
            isZoomed && 'opacity-0'
          )}
        />

        {/* Zoomed Background Layer */}
        {isZoomed && (
          <div
            className="absolute inset-0 bg-no-repeat pointer-events-none"
            style={{
              backgroundImage: `url(${activeImage})`,
              backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
              backgroundSize: '220%',
            }}
          />
        )}

        <div className="absolute bottom-3 right-3 p-2 bg-white/90 backdrop-blur-md rounded-xl text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-200/80 shadow-xs">
          <Maximize2 className="w-4 h-4" />
        </div>
      </div>

      {/* Thumbnail Bar */}
      {images.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 bg-white p-1 cursor-pointer',
                activeIndex === idx
                  ? 'border-indigo-600 ring-2 ring-indigo-600/20 shadow-sm scale-105'
                  : 'border-slate-200 hover:border-slate-400 opacity-70 hover:opacity-100'
              )}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover rounded-xl"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
