import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const doctors = defineCollection({
  loader: glob({ base: './src/content/doctors', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    thumbnail: image().optional(),
    specialties: z.string(),
    medical_license: z.string().optional(),
    cities: z.string(),
    description: z.string().optional(),
    clinics: z.array(z.object({
      name: z.string().optional(),
      address: z.string().optional(),
    })).optional(),
    seo_content: z.string().optional(),
  }),
})

const hospitals = defineCollection({
  loader: glob({ base: './src/content/hospitals', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    thumbnail: image().optional(),
    hospital_type: z.string(),
    specialties: z.array(z.string()).optional(),
    cities: z.string(),
    medical_license: z.string().optional(),
    description: z.string().optional(),
    address: z.string().optional(),
    seo_content: z.string().optional(),
  }),
})

export const collections = { doctors, hospitals }
