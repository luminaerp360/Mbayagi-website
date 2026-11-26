import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { GalleryItem, PROFILE_INFO } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
  onBookSimilar: (item: GalleryItem) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  items,
  onClose,
  onSelect,
  onBookSimilar,
}) => {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const currentIndex = items.findIndex((i) => i.id === item.id);
        const nextIndex = (currentIndex + 1) % items.length;
        onSelect(items[nextIndex]);
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = items.findIndex((i) => i.id === item.id);
        const prevIndex = (currentIndex - 1 + items.length) % items.length;
        onSelect(items[prevIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, items, onClose, onSelect]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);
  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIndex]);
  };
  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % items.length;
    onSelect(items[nextIndex]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/95 backdrop-blur-md p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-[#121110] border border-[#272523] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-right Close button */}
        <button
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-lg bg-[#181615]/90 border border-[#2E2B28] text-[#FAF8F5] hover:bg-[#5A1E1E] transition-colors flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Stage */}
        <div className="lg:col-span-8 relative bg-[#09090B] flex items-center justify-center min-h-[340px] max-h-[60vh] lg:max-h-[88vh] overflow-hidden">
          <ResilientImage
            src={item.src}
            alt={item.title}
            fallbackTitle={item.title}
            fallbackSubtitle={item.event}
            className="w-full h-full max-h-[60vh] lg:max-h-[88vh] object-contain"
          />

          {/* Prev / Next Controls */}
          {items.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#121110]/85 border border-[#2E2B28] text-[#FAF8F5] hover:bg-[#5A1E1E] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#121110]/85 border border-[#2E2B28] text-[#FAF8F5] hover:bg-[#5A1E1E] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Editorial Metadata Panel */}
        <div className="lg:col-span-4 p-6 md:p-8 flex flex-col justify-between bg-[#121110] text-[#FAF8F5] overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#A39E93] font-mono tabular-nums mb-4">
              <span>
                {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{item.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{item.year}</span>
            </div>

            <h3 className="font-serif text-2xl font-semibold text-[#FAF8F5] tracking-tight mb-2">
              {item.title}
            </h3>

            <p className="text-xs text-[#C89D54] mb-6">
              {item.event} · {item.location}
            </p>

            <p className="text-sm text-[#D6D2C9] leading-relaxed mb-6">
              {item.caption}
            </p>

            <div className="pt-5 border-t border-[#272523] space-y-3 text-xs">
              <div>
                <span className="text-[#8C867B] block mb-0.5">Sartorial & Stage Note</span>
                <span className="text-[#E6E2DC]">{item.wardrobeNote}</span>
              </div>
              <div>
                <span className="text-[#8C867B] block mb-0.5">Host & Talent</span>
                <span className="text-[#E6E2DC]">Mbayagi Kevin (@mbayagi)</span>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[#272523] flex flex-col gap-3">
            <button
              onClick={() => onBookSimilar(item)}
              className="w-full py-3 px-4 rounded-lg bg-[#6E2222] hover:bg-[#842929] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book Mbayagi for a Similar Event</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
