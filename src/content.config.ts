import { z, defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'

const work = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/work' }),
	schema: () =>
		z.object({
			title: z.string(),
			subtitle: z.string(),
			description: z.string(),
			list: z.array(z.string()),
			featuredImage: z.string()
		})
})

const blog = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
	schema: () =>
		z.object({
			title: z.string(),
			subtitle: z.string().optional(),
			pubDate: z.date(),
			author: z.string(),
			description: z.string(),
			introduction: z.string().optional(),
			image: z.string().optional(),
			video: z.string().optional(),
			featured: z.boolean().optional()
		})
})

export const collections = {
	work,
	blog
}
