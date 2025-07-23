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
			image: z.string().optional(),
			video: z.string().optional(),
			imageThumbnail: z.string().optional(),
			videoThumbnail: z.string().optional()
		})
})

export const collections = {
	work,
	blog
}
