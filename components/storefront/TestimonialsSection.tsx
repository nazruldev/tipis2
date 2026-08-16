'use client';

import React, { useState } from 'react';
import { Testimonial } from '@/lib/storefront-types';
import { Star, CheckCircle2, MessageSquarePlus, Sparkles, Quote, ThumbsUp, Send, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  onAddTestimonial: (newTestimonial: Omit<Testimonial, 'id' | 'date' | 'verified'>) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonials,
  onAddTestimonial,
}) => {
  const { t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [productName, setProductName] = useState('Grey Goose Original Vodka');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    onAddTestimonial({
      name,
      city: city || 'Jakarta',
      rating,
      productName,
      comment,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsModalOpen(false);
      setName('');
      setCity('');
      setComment('');
      setRating(5);
    }, 1200);
  };

  return (
    <section className="py-10 sm:py-20 bg-[#0A0A0A] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#C5A059] mb-2 font-medium">
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
              <span>{t.testimonialsBadge}</span>
            </div>
            <h2 className="font-serif text-xl sm:text-3xl font-normal text-white">
              {t.testimonialsTitle}
            </h2>
            <p className="text-xs sm:text-sm text-white/50 mt-1 max-w-xl">
              {t.testimonialsDesc}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto scrollbar-none">
            <div className="hidden sm:flex bg-[#121212] border border-white/5 px-4 py-2.5 rounded-2xl items-center gap-3 shrink-0">
              <div className="flex text-[#C5A059]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#C5A059]" />
                ))}
              </div>
              <div className="text-xs">
                <span className="font-semibold text-white">4.9 / 5.0</span>{' '}
                <span className="text-white/40">(1,420+ Ulasan)</span>
              </div>
            </div>

            <button
              id="write-review-btn"
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-4 py-2.5 rounded-2xl text-xs uppercase tracking-wider active:scale-95 transition-all"
            >
              <MessageSquarePlus className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{t.writeReviewBtn}</span>
            </button>
          </div>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="bg-[#121212] border border-white/5 rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col justify-between hover:border-white/20 transition-all relative group min-w-0"
            >
              <Quote className="w-8 h-8 text-[#C5A059]/10 absolute top-5 right-5 pointer-events-none group-hover:text-[#C5A059]/20 transition-colors" />

              <div className="space-y-3.5">
                {/* Rating stars & product tag */}
                <div className="flex items-center justify-between">
                  <div className="flex text-[#C5A059]">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C5A059]" />
                    ))}
                  </div>
                  <span className="text-[10px] text-white/30">{test.date}</span>
                </div>

                {/* Comment quote */}
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed italic">
                  "{test.comment}"
                </p>

                {/* Purchased product badge */}
                <div className="inline-block bg-[#161616] text-[#C5A059] text-[10px] px-2.5 py-1 rounded-lg border border-white/5 uppercase tracking-wider font-medium">
                  {test.productName}
                </div>
              </div>

              {/* Author info */}
              <div className="flex items-center justify-between pt-4 mt-5 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#161616] border border-white/10 text-[#C5A059] flex items-center justify-center font-serif text-sm">
                    {test.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium text-xs text-white flex items-center gap-1.5">
                      {test.name}
                      {test.verified && (
                        <CheckCircle2 className="w-3 h-3 text-[#C5A059]" aria-label="Pembeli Terverifikasi" />
                      )}
                    </h4>
                    <span className="text-[10px] text-white/40">{test.city}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[10px] text-white/40 hidden sm:flex">
                  <ThumbsUp className="w-3 h-3 text-white/30" />
                  <span>{t.helpful}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Submitting New Review */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <div className="relative w-full max-w-md bg-[#161616] border border-white/10 rounded-3xl shadow-2xl p-6 z-10 text-white animate-in zoom-in-95">
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <h3 className="font-serif text-lg text-white">
                  {t.writeReviewBtn}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-7 h-7 rounded-full bg-white/5 text-white/50 hover:text-white flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-[#C5A059] mx-auto" />
                  <h4 className="font-serif text-lg text-white">Ulasan Berhasil Dikirim</h4>
                  <p className="text-xs text-white/50">Terima kasih atas ulasan berharga Anda.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 mt-4 text-xs">
                  <div>
                    <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1">Nama Anda *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Daniel W."
                      className="w-full bg-[#121212] text-white rounded-xl px-3.5 py-2.5 border border-white/10 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1">Kota / Lokasi</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Jakarta Selatan"
                        className="w-full bg-[#121212] text-white rounded-xl px-3.5 py-2.5 border border-white/10 focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1">Rating</label>
                      <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                        className="w-full bg-[#121212] text-white rounded-xl px-3.5 py-2.5 border border-white/10 focus:outline-none focus:border-[#C5A059]"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                        <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                        <option value={3}>⭐⭐⭐ (3/5)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1">Minuman yang Dipesan</label>
                    <input
                      type="text"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="Contoh: The Macallan 12 / Corona"
                      className="w-full bg-[#121212] text-white rounded-xl px-3.5 py-2.5 border border-white/10 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1">Ulasan Pengalaman *</label>
                    <textarea
                      required
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Ceritakan tentang kecepatan kurir, kondisi suhu botol, rasa, atau keaslian pita cukai..."
                      className="w-full bg-[#121212] text-white rounded-xl px-3.5 py-2.5 border border-white/10 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-semibold py-3 rounded-xl uppercase tracking-widest text-xs transition-all shadow"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Kirim Ulasan</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
