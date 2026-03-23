'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export interface VideoCategoryFilterProps {
  categories: string[]
  selectedCategory: string | null
  onCategoryChange: (category: string | null) => void
}

export function VideoCategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
}: VideoCategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      <Button
        variant={selectedCategory === null ? 'default' : 'outline'}
        onClick={() => onCategoryChange(null)}
        className="text-sm"
      >
        All Videos
      </Button>
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? 'default' : 'outline'}
          onClick={() => onCategoryChange(category)}
          className="text-sm"
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
