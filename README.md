# Toki Astro Theme

Modern, minimal website template for creative agencies. Fully responsive, fast-loading, and perfect for showcasing your work with style.

## Introduction

### About

Toki is a sleek, modern website template built for creative agencies and studios. With bold typography, smooth animations, and a fully responsive layout, it offers an elegant way to showcase portfolios, services, and case studies. Designed for flexibility and performance, Toki includes dark/light mode, reusable components, and CMS-ready structure—making it easy to launch a high-impact, professional site.

### Features

- **Tailwind CSS Framework:** Built with Tailwind CSS for rapid UI development and a fully responsive design out of the box.
- **Top Performance Scores:** Achieve perfect 100/100 scores on Google PageSpeed Insights.
- **Dark & Light Mode Support:** Seamlessly switch between light and dark themes to match user preferences and system settings.
- **Fully Responsive & Brand-Ready:** Optimized for all screen sizes, with flexible customization options to reflect your brand identity.
- **SEO Optimized:** Built with SEO best practices in mind, including perfect PageSpeed performance scores for maximum visibility and ranking potential.
- **12+ Pre-Built Pages:** Get started quickly with professionally designed pages including Home, About, Services, Contact, and more.
- **Advanced Mega Menu:** Supports complex navigation needs with an intuitive and scalable menu layout.
- **Content Management via JSON:** Easily update and manage site content using structured and maintainable JSON files.
- **Blog & E-Guides Collections:** Feature your articles and resources in dedicated, organized content sections.
- **Paginated Blog Layout:** Improve content discoverability with built-in pagination for blog and guide listings.
- **Smooth Page Transitions:** Enhance user experience with subtle loading animations and transition effects.
- **Clean Code Architecture:** Follows a clear and maintainable folder structure, ideal for developers and teams.
- **Heroicons Integration:** Access a complete set of high-quality icons provided by the Tailwind Heroicons library.
- **Modular UI Components:** Designed with reusability in mind—customize and extend UI blocks effortlessly.
- **35+ Reusable Components:** Build polished layouts faster with a wide selection of versatile components.
- **Built-in Analytics Support:** Easily integrate Google Analytics and Google Tag Manager to track performance and user behavior.
- **Functional Contact Form:** Includes a fully integrated Web3Forms contact form for seamless submissions.
- **Keystatic CMS Integration:** Manage content with ease using Keystatic—a modern, headless CMS solution.
- **Sitemap Included:** Automatically generated sitemap to support SEO and improve indexing by search engines.
- **Premium Discord Support:** Enjoy priority assistance and technical guidance through our dedicated Discord community.

## Getting Started

### Commands

After downloading the theme, install the dependencies and run it on your local server. Check the `package.json` file for available scripts.

> **Note**: Requires Node.js version 20.3.0 or later.

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Installs dependencies                        |
| `npm run dev`     | Starts local dev server at `localhost:4321`  |
| `npm run build`   | Build your production site to `./dist/`      |
| `npm run preview` | Preview your build locally, before deploying |

### Folder structure

Inside Toki Astro project, you'll see the following folders and files:

```plaintext
/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── blocks/
│   │   │   └── ...
│   │   ├── scripts/
│   │   │   └── ...
│   │   └── ui/
│   │       └── ...
│   ├── config/
│   │   └── ...
│   ├── content/
│   │   ├── blog/
│   │   │   └── ...
│   │   └── work/
│   │       └── ...
│   ├── data/
│   │   └── ...
│   ├── icons/
│   │   └── ...
│   ├── layouts/
│   │   └── ...
│   └── pages/
│       └── ...
└── package.json
```

| Directory/File           | Description                                                                                                                        |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `public/`                | Contains static assets like images and the favicon. These files are served directly at the root URL.                               |
| `src/assets/`            | Contains all images and assets used in the project.                                                                                |
| `src/components/`        | Contains reusable components for your site. This directory is divided into `ui` for UI components and `blocks` for section blocks. |
| `src/components/blocks/` | Contains Section blocks used throughout the site.                                                                                  |
| `src/components/ui/`     | Contains individual UI components.                                                                                                 |
| `src/config/`            | Contains configuration files for the project in typescript format.                                                                 |
| `src/content/`           | Holds collection data, such as case studies.                                                                                       |
| `src/data/`              | Contains JSON files with content data (like features, testimonials etc).                                                           |
| `src/icons/`             | Contains all icons used in the project, most are sourced from [Heroicons](https://heroicons.com/).                                 |
| `src/layouts/`           | Contains layout components that define the overall structure of your pages.                                                        |
| `src/pages/`             | Contains `.astro` files for each page. Each file here is exposed as a route based on its file name.                                |
| `package.json`           | Lists dependencies and scripts for your project, including metadata and various package requirements.                              |

## Theme Configuration

The configuration files are located in the `src/config` directory, written in TypeScript. They contain various settings for the theme, including:

| Configuration Files        | Description                                                              |
| -------------------------- | ------------------------------------------------------------------------ |
| `src/config/config.ts`     | Basic configuration settings including SEO, mode, and scroll animations. |
| `src/config/navigation.ts` | Menu TypeScript interface options and JSON files for navigation.         |
| `src/config/analytics.ts`  | Analytics configuration file.                                            |

## Theme Customization

### Customize the Colors

The theme uses two main colors: primary and neutral. These colors are defined in the Tailwind CSS configuration file. To personalize the color scheme of your project, you can easily modify these color values.

To customize the colors, follow these steps:

1. Open the `tailwind.config.js` file.
2. Find the `theme` section within the file.
3. Under `theme`, locate the `extend` property and then the `colors` object.
4. Modify the color values for `primary` and `neutral` to suit your preferred color palette.

You can use the [tailwind CSS colors](https://nodejs.org/en/download/) or create your [own palette](https://uicolors.app/create) .

### Customize the Fonts

To customize the fonts used in your project, follow these steps:

1. **Update the Tailwind CSS Configuration**

   Open the `tailwind.config.js` file. In the `theme` section, find the `extend` property and update the `fontFamily` object.

2. **Ensure Font Packages are Installed**

   Verify that the necessary font packages are included in your `package.json` file and also imported in the `src/layouts/Layout.astro` file.

You can add your own fonts by following [this guide](https://docs.astro.build/en/guides/fonts/#using-fontsource)

### Dark/Light Mode

By default, the site uses forced modes, which can be either light or dark, depending on the chosen layout. The light layout sets the class to **`mode-light`** and the dark layout sets it to **`mode-dark`**. This setting allows you to maintain a fixed appearance across the site regardless of user preferences or system settings.

However, if you want to give users the ability to switch between themes, you can configure the theme to use the **`mode-auto`** class. You can easily do this by adding the **`mode-auto`** class to the **`src/layouts/LayoutDesign.astro`** and **`src/layouts/LayoutCode.astro`** files instead of using **`mode-light`** or **`mode-dark`** and uncommenting the ThemeSwitcher component in the NavigationBar component.

## Content Management

Toki includes Keystatic CMS integration for Case Studies collection management. The configuration can be found in `keystatic.config.ts`, which defines:

- Content collections structure
- Field configurations
- Storage settings

Keystatic is currently configured for the `caseStudiesDesign` collection. You can switch or configure both collections as needed.

To use Keystatic:

1. Run the development server
2. Access the dashboard at `http://127.0.0.1:4321/keystatic`
3. Configure cloud storage in production:

```typescript
storage: import.meta.env.DEV === true ? { kind: "local" } : { kind: "cloud" },
cloud: {
  project: '[TEAM_NAME]/[PROJECT_NAME]',
},
```

4. Set the folder for the content files in the `collections` property

For more details, see [Keystatic's documentation](https://keystatic.com/docs/introduction).

## Want more themes?

Check out **Foxi Pro**, our premium Astro website template with fully responsive, customizable Tailwind CSS components.

![foxi-pro](https://oxygenna-themes.b-cdn.net/foxi-pro-astro/foxi-pro.png)

[![Get Foxi Pro](https://oxygenna-themes.b-cdn.net/foxi-pro-astro/primary-button-get-foxi-pro.svg)](https://astro.build/themes/details/foxi-pro/)
[![View live Demo](https://oxygenna-themes.b-cdn.net/foxi-pro-astro/secondary-button-foxi-pro-demo.svg)](https://foxi-pro.netlify.app)

## License

Copyright 2025 - Designed & Developed by [Oxygenna](http://www.oxygenna.com/)

[![Hire Us](https://oxygenna-themes.b-cdn.net/foxi-astro/hireus.png)](mailto:info@oxygenna.com,christos@oxygenna.com)
