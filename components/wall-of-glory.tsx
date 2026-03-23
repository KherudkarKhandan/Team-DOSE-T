'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const athletes = [
  { id: 1, name: 'Sharad Rakhonde', achievement: 'Ironman Gurye, Korea – 2025', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-1-qD7za0J0Xy633nj3jPXvjRw67SmEWT.jpg' },
  { id: 2, name: 'Sandip Shelke', achievement: 'Ironman Gurye, Korea – 2025', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-2-OrArK7tc8JmtZrdBTzv8QU6QKTZj9B.jpg' },
  { id: 3, name: 'Viraj Mahajan', achievement: 'Ironman 70.3 Goa – 2025', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-3-DfUKj7SoYrIRCTsoKTAheqaQDD4puz.jpg' },
  { id: 4, name: 'Milind Kherudkar', achievement: 'Ironman 70.3 Goa – 2025', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-4-D8hvZbvs4j3ODNVc8MxCNj3YTbaLNw.jpg' },
  { id: 5, name: 'Sarabjot Singh', achievement: 'Ironman 70.3 Goa – 2025', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-5-W9hKtAFFCkPZICeMxCVtbKGnEt4paZ.jpg' },
  { id: 6, name: 'Aishwarya Aghav', achievement: 'Bergman Ozar 2025', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-6%20%281%29-eNX1FIJyHRabVFk2Xkz8bGjdUhk93C.jpg' },
  { id: 7, name: 'Dipak Kunkulol', achievement: 'Comrades Marathon, South Africa – 2025', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-7-iQxEtHU4u5Nes8BjmGEsw2ZwEV1NJk.jpg' },
  { id: 8, name: 'Noufal Chakkachurayil', achievement: 'Qatar East to West Ultra – 2025', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-8-OebScdCFGmLqFyUo2RvhQd7ZkRJXq6.jpg' },
  { id: 9, name: 'Deepmala Salunkhe', achievement: 'Border Run – 2025 & Comrades Marathon – 2024', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-9-31SZwMaqnn8bxgVISyRR5AqnyS5e9U.jpg' },
  { id: 10, name: 'Aman Ghutke', achievement: 'Bergman Ozar – 2025', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-10-0iMzaz2TeQP1YConVSl6Fc4DHRg1C0.jpg' },
  { id: 11, name: 'DCP Vikram Sali', achievement: 'Bergman Ozar – 2025', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-11-Ny7fa3GQlVatxWgjklzLukO08PzTmu.jpg' },
  { id: 12, name: 'Prajatkumar Narwade', achievement: 'Bergman 113 Ozar – 2025', url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/athlete-12-epyx7M4U6E9jC443XxNHry4o8YM5su.jpg' },
]

export function WallOfGlory() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % athletes.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + athletes.length) % athletes.length)
  }

  // Desktop: show 4 athletes at a time
  const getVisibleAthletes = () => {
    const visible = []
    for (let i = 0; i < 4; i++) {
      visible.push(athletes[(currentIndex + i) % athletes.length])
    }
    return visible
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-4">
            <span className="text-sm font-bold text-primary">Community Heroes</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Wall of Glory</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Celebrating the incredible athletes of Team Dose-T who push their limits and inspire our community
          </p>
        </div>

        {/* Desktop Grid - Hidden on mobile */}
        <div className="hidden md:grid md:grid-cols-4 gap-6 mb-8">
          {getVisibleAthletes().map((athlete, index) => (
            <div
              key={athlete.id}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
              {/* Ranking Badge */}
              <div className="absolute top-3 left-3 z-10 bg-primary text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
                {String(currentIndex + index + 1).padStart(2, '0')}
              </div>

              {/* Image Container */}
              <div className="relative overflow-hidden bg-muted h-72">
                <img
                  src={athlete.url}
                  alt={athlete.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Info Section */}
              <div className="bg-card p-4 flex-1 flex flex-col justify-between border-t border-border/50">
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-2 line-clamp-2">{athlete.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{athlete.achievement}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden mb-8">
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            {/* Ranking Badge */}
            <div className="absolute top-3 left-3 z-10 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
              {String(currentIndex + 1).padStart(2, '0')}
            </div>

            {/* Current Athlete Image */}
            <img
              src={athletes[currentIndex].url}
              alt={athletes[currentIndex].name}
              className="w-full h-96 object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>

          {/* Athlete Info */}
          <div className="bg-card p-4 rounded-b-xl border border-t-0 border-border/50 mb-6">
            <h3 className="font-bold text-foreground text-lg mb-1">{athletes[currentIndex].name}</h3>
            <p className="text-sm text-muted-foreground">{athletes[currentIndex].achievement}</p>
          </div>

          {/* Mobile Indicator */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {athletes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentIndex ? 'bg-primary w-6' : 'bg-muted-foreground'
                }`}
                aria-label={`Go to athlete ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Navigation - Show on both desktop and mobile */}
        <div className="flex items-center justify-between gap-4">
          <Button
            onClick={prevSlide}
            variant="outline"
            size="icon"
            className="rounded-full hover:bg-primary hover:text-white hover:border-primary"
            aria-label="Previous athletes"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <div className="flex-1 text-center">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-bold text-foreground">{currentIndex + 1}</span> -{' '}
              <span className="font-bold text-foreground">
                {Math.min(currentIndex + 4, athletes.length)}
              </span>{' '}
              of <span className="font-bold text-foreground">{athletes.length}</span> athletes
            </p>
          </div>

          <Button
            onClick={nextSlide}
            variant="outline"
            size="icon"
            className="rounded-full hover:bg-primary hover:text-white hover:border-primary"
            aria-label="Next athletes"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
