import { describe, expect, it } from 'vitest'

import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

import { recipes } from '../data/recipes'

describe('Local recipe dataset', () => {
  it('contains the eight Week 1 recipes', () => {
    expect(recipes).toHaveLength(8)
  })

  it('contains unique recipe IDs', () => {
    const ids = recipes.map((recipe) => recipe.id)

    const uniqueIds = new Set(ids)

    expect(uniqueIds.size).toBe(recipes.length)
  })

  it('contains all required fields with valid values', () => {
    recipes.forEach((recipe) => {
      expect(recipe.id).toBeTruthy()

      expect(typeof recipe.name).toBe('string')
      expect(recipe.name.trim().length).toBeGreaterThan(0)

      expect(typeof recipe.category).toBe('string')

      expect(Number.isFinite(recipe.time)).toBe(true)
      expect(recipe.time).toBeGreaterThan(0)

      expect(typeof recipe.veg).toBe('boolean')

      expect(Array.isArray(recipe.ingredients)).toBe(true)

      expect(recipe.ingredients.length).toBeGreaterThan(0)

      recipe.ingredients.forEach((ingredient) => {
        expect(typeof ingredient).toBe('string')
        expect(ingredient.trim().length).toBeGreaterThan(0)
      })
    })
  })

  it('covers every required meal category', () => {
    const requiredCategories = [
      'Breakfast',
      'Lunch',
      'Dinner',
      'Dessert',
    ]

    const categories = recipes.map(
      (recipe) => recipe.category,
    )

    requiredCategories.forEach((category) => {
      expect(categories).toContain(category)
    })

    recipes.forEach((recipe) => {
      expect(requiredCategories).toContain(recipe.category)
    })
  })

  it('references existing local recipe photographs', () => {
    recipes.forEach((recipe) => {
      expect(recipe.image).toMatch(/^\/images\//)

      const imagePath = resolve(
        'public',
        recipe.image.slice(1),
      )

      expect(
        existsSync(imagePath),
        `Missing image for ${recipe.name}`,
      ).toBe(true)
    })
  })
})