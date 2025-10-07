import { config, fields, collection } from "@keystatic/core";

export default config({
  storage: { kind: "local" },
  cloud: {
    project: "toki-astro-theme/toki-astro-theme",
  },
  ui: {
    brand: { name: "Open Opportunities" },
  },
  collections: {
    blog: collection({
      label: "Blog",
      path: "src/content/blog/**",
      slugField: "title",
      format: {
        contentField: "body",
        type: "md", // 👈 ensures .md with frontmatter
      },
      schema: {
        title: fields.text({
          label: "Title",
          validation: { isRequired: true },
        }),
        subtitle: fields.text({ label: "Subtitle" }),
        pubDate: fields.date({
          label: "Publication Date",
          validation: { isRequired: true },
        }),
        author: fields.text({
          label: "Author",
          validation: { isRequired: true },
        }),
        description: fields.text({
          label: "Description",
          validation: { isRequired: true },
        }),
        image: fields.text({ label: "Image URL" }),
        video: fields.text({ label: "Video URL" }),
        imageThumbnail: fields.text({
          label: "Image Thumbnail",
        }),
        videoThumbnail: fields.text({
          label: "Video Thumbnail",
        }),
        body: fields.markdoc({
          label: "Body",
          extension: "md",
        }),
      },
    }),
    guides: collection({
      label: "Guides",
      path: "src/content/guides/**",
      slugField: "title",
      format: {
        contentField: "body",
        type: "md", // 👈 ensures .md with frontmatter
      },
      schema: {
        title: fields.text({
          label: "Title",
          validation: { isRequired: true },
        }),
        subtitle: fields.text({ label: "Subtitle" }),
        pubDate: fields.date({
          label: "Publication Date",
          validation: { isRequired: true },
        }),
        author: fields.text({
          label: "Author",
          validation: { isRequired: true },
        }),
        description: fields.text({
          label: "Description",
          validation: { isRequired: true },
        }),
        body: fields.markdoc({
          label: "Body",
          extension: "md",
        }),
      },
    }),
    research: collection({
      label: "Research Pages",
      path: "src/content/research/**",
      slugField: "title",
      format: {
        contentField: "body",
        type: "md", // 👈 ensures .md with frontmatter
      },
      schema: {
        title: fields.text({
          label: "Title",
          validation: { isRequired: true },
        }),
        pubDate: fields.date({
          label: "Publication Date",
          validation: { isRequired: true },
        }),
        abstract: fields.text({
          label: "Abstract",
          multiline: true,
          validation: { isRequired: true },
        }),
        description: fields.text({
          label: "Short Description (SEO)",
          validation: { isRequired: true },
        }),
        body: fields.markdoc({
          label: "Main Content",
          extension: "md",
        }),
        charts: fields.array(
          fields.object({
            title: fields.text({ label: "Chart Title" }),
            dataFile: fields.file({
              label: "Chart Data File",
              directory: "public/charts",
            }),
            description: fields.text({
              label: "Chart Description",
              multiline: true,
            }),
          }),
          { label: "Charts" }
        ),
      },
    }),
    releaseNotes: collection({
      label: "Release Notes",
      path: "src/content/releases/**",
      slugField: "title",
      format: {
        contentField: "body",
        type: "md", // 👈 ensures .md with frontmatter
      },
      schema: {
        title: fields.text({
          label: "Title",
          validation: { isRequired: true },
        }),
        pubDate: fields.date({
          label: "Release Date",
          validation: { isRequired: true },
        }),
        description: fields.text({
          label: "Short Description",
          validation: { isRequired: true },
        }),
        body: fields.markdoc({
          label: "Details",
          extension: "md",
        }),
      },
    }),
    work: collection({
      label: "Work",
      path: "src/content/work/**",
      slugField: "title",
      format: {
        contentField: "body",
        type: "md", // 👈 ensures .md with frontmatter
      },
      schema: {
        title: fields.text({
          label: "Title",
          validation: { isRequired: true },
        }),
        subtitle: fields.text({
          label: "Subtitle",
          validation: { isRequired: true },
        }),
        description: fields.text({
          label: "Description",
          validation: { isRequired: true },
        }),
        list: fields.array(fields.text({ label: "List Item" }), {
          label: "List",
        }),
        imageThumbnail: fields.text({
          label: "Image Thumbnail",
          validation: { isRequired: true },
        }),
        image: fields.text({ label: "Image URL" }),
        video: fields.text({ label: "Video URL" }),
        introduction: fields.object(
          {
            title: fields.text({
              label: "Title",
              validation: { isRequired: true },
            }),
            subtitle: fields.text({
              label: "Subtitle",
              validation: { isRequired: true },
            }),
            body: fields.text({
              label: "Body",
              validation: { isRequired: true },
              multiline: true,
            }),
          },
          { label: "Introduction" }
        ),
        whatWeDid: fields.object(
          {
            title: fields.text({
              label: "Title",
              validation: { isRequired: true },
            }),
            subtitle: fields.text({
              label: "Subtitle",
              validation: { isRequired: true },
            }),
            images: fields.array(fields.text({ label: "Image URL" }), {
              label: "Images",
            }),
            body: fields.text({
              label: "Body",
              validation: { isRequired: true },
              multiline: true,
            }),
          },
          { label: "What We Did" }
        ),
        feedback: fields.object(
          {
            title: fields.text({
              label: "Title",
              validation: { isRequired: true },
            }),
            subtitle: fields.text({
              label: "Subtitle",
              validation: { isRequired: true },
            }),
            clientFeedback: fields.object(
              {
                blockquote: fields.text({
                  label: "Blockquote",
                  validation: { isRequired: true },
                }),
                figcaption: fields.text({
                  label: "Figcaption",
                  validation: { isRequired: true },
                }),
              },
              { label: "Client Feedback" }
            ),
            body: fields.text({
              label: "Body",
              validation: { isRequired: true },
              multiline: true,
            }),
          },
          { label: "Feedback" }
        ),
        body: fields.markdoc({
          label: "Work Post Body (Not required)",
          extension: "md",
        }),
      },
    }),
    /*
    help: collection({
      label: "Help Articles",
      path: "src/content/help/**",
      slugField: "title",
      format: {
        contentField: "body",
        type: "md", // generates Markdown files with frontmatter
      },
      schema: {
        title: fields.text({
          label: "Title",
          validation: { isRequired: true },
        }),
        subtitle: fields.text({
          label: "Subtitle",
        }),
        category: fields.select({
          label: "Category",
          options: [
            { label: "Getting Started", value: "getting-started" },
            { label: "Account", value: "account" },
            { label: "Billing", value: "billing" },
            { label: "Technical", value: "technical" },
            { label: "Other", value: "other" },
          ],
        }),
        relatedGuides: fields.array(
          fields.relationship({
            label: "Related Guides",
            collection: "guides",
          }),
          { label: "Related Guides" }
        ),
        media: fields.object(
          {
            image: fields.text({ label: "Image URL" }),
            video: fields.text({ label: "Video URL" }),
          },
          { label: "Image or Video" }
        ),
        body: fields.markdoc({
          label: "Body",
          extension: "md",
        }),
      },
    }),
    */
    staff: collection({
      label: "Staff Members",
      path: "src/content/staff/**",
      slugField: "name",
      format: {
        contentField: "body",
        type: "md",
      },
      schema: {
        name: fields.text({
          label: "Full Name",
          validation: { isRequired: true },
        }),
        title: fields.text({
          label: "Job Title",
          validation: { isRequired: true },
        }),
        bio: fields.text({
          label: "Short Bio",
          multiline: true,
        }),
        linkedin: fields.url({
          label: "LinkedIn URL",
        }),
        order: fields.number({
          label: "Order",
          description: "Controls display order on the team page",
          validation: { isRequired: true, min: 1 },
        }),
        body: fields.markdoc({
          label: "Body (optional)",
          extension: "md",
        }),
      },
    }),
  },
});
