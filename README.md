# Sri Krishna Binding Works (SKBW) — Static Company Website

A static, SEO-optimized website for Sri Krishna Binding Works built with Next.js 13, featuring a git-based CMS (Decap/Netlify CMS) for content management.

## Features

- **Static Site Generation**: Fully static export for deployment on any web server
- **SEO Optimized**: Meta tags, Open Graph, JSON-LD structured data, sitemap.xml, and robots.txt
- **Git-based CMS**: Decap CMS (formerly Netlify CMS) for managing services and blog posts
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Performance**: Lazy-loading images, optimized builds
- **Content Management**: Markdown-based content for services and blog

## Pages

- **Home** (`/`) - Hero section, services preview, stats, blog preview
- **About** (`/about`) - Company story, values, and commitment
- **Services** (`/services`) - List of all services by category
- **Service Detail** (`/services/[slug]`) - Individual service pages
- **Blog** (`/blog`) - Blog post index
- **Blog Post** (`/blog/[slug]`) - Individual blog posts
- **Contact** (`/contact`) - Contact form and information
- **Admin** (`/admin`) - CMS interface for content management

## Tech Stack

- **Framework**: Next.js 13.5 with App Router
- **Styling**: Tailwind CSS with shadcn/ui components
- **CMS**: Decap CMS (git-based)
- **Content**: Markdown files with gray-matter frontmatter parsing
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Content Management

### Using the CMS (Recommended)

1. Start the development server: `npm run dev`
2. Navigate to [http://localhost:3000/admin](http://localhost:3000/admin)
3. For local development, the CMS is configured with `test-repo` backend
4. Add/edit/delete services and blog posts through the UI
5. Changes are saved to markdown files in `content/`

### Manual Content Editing

#### Services

Service files are stored in `content/services/` as markdown files with frontmatter:

```markdown
---
title: "Service Title"
slug: "service-slug"
category: "Category Name"
shortDescription: "Brief description"
featuredImage: "/uploads/image.jpg"
price: "Optional pricing info"
---

Full service description in markdown...
```

#### Blog Posts

Blog posts are stored in `content/blog/` as markdown files:

```markdown
---
title: "Post Title"
slug: "post-slug"
date: "2025-11-01"
featuredImage: "/uploads/image.jpg"
---

Full blog post content in markdown...
```

### Media Files

Upload images to `public/uploads/`. They will be accessible at `/uploads/filename.jpg`.

## Building for Production

```bash
npm run build
```

This will:
1. Run `prebuild` script to generate `sitemap.xml` and `robots.txt`
2. Build the Next.js static site to the `out/` directory

## Testing the Production Build Locally

After building, serve the static files:

```bash
npx serve out
```

Or use any static file server of your choice.

## Deployment

The `out/` directory contains your complete static website. Deploy it to:

- **Any web server**: Upload the `out/` folder contents via FTP/SFTP
- **Netlify**: Connect your Git repository and set build command to `npm run build`
- **Vercel**: Deploy with automatic Next.js detection
- **GitHub Pages**: Copy `out/` contents to your gh-pages branch
- **Traditional hosting**: Upload to public_html or equivalent

### Important Deployment Notes

1. The CMS requires git-gateway configuration for production
2. Update `DOMAIN` in `scripts/generate-sitemap.js` to your production domain
3. Configure Netlify Identity or GitHub OAuth for CMS authentication in production

## CMS Authentication Setup (Production)

For production deployment with Decap CMS:

### Option 1: Netlify (Recommended)

1. Deploy to Netlify
2. Enable Netlify Identity in site settings
3. Enable Git Gateway in Identity settings
4. Update `public/admin/config.yml`:
   ```yaml
   backend:
     name: git-gateway
     branch: main
   ```

### Option 2: GitHub OAuth

1. Create a GitHub OAuth App
2. Use a proxy service like netlify-cms-github-oauth-provider
3. Configure in `public/admin/config.yml`

### Option 3: Personal Access Token (Development Only)

For local testing, uncomment the test-repo backend in `public/admin/config.yml`.

## Project Structure

```
project/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Home page
│   ├── about/               # About page
│   ├── services/            # Services pages
│   ├── blog/                # Blog pages
│   ├── contact/             # Contact page
│   └── layout.tsx           # Root layout
├── components/              # React components
│   ├── Header.tsx           # Site header
│   ├── Footer.tsx           # Site footer
│   ├── MarkdownContent.tsx  # Markdown renderer
│   └── ui/                  # shadcn/ui components
├── content/                 # Markdown content
│   ├── services/            # Service markdown files
│   └── blog/                # Blog post markdown files
├── lib/                     # Utility functions
│   └── content.ts           # Content parsing utilities
├── public/                  # Static assets
│   ├── admin/               # Decap CMS config
│   │   ├── config.yml       # CMS configuration
│   │   └── index.html       # CMS entry point
│   └── uploads/             # Media uploads
└── scripts/                 # Build scripts
    └── generate-sitemap.js  # Sitemap/robots generator
```

## Customization

### Brand Colors

The primary brand color is `#ffb703` (amber). Update in:
- Tailwind config for global changes
- Individual component files for specific elements

### Company Information

Update company details in:
- `app/layout.tsx` - Site metadata
- `components/Footer.tsx` - Footer contact info
- `app/page.tsx` - JSON-LD structured data
- Content markdown files

### SEO

Update SEO settings:
- `app/layout.tsx` - Default metadata
- Individual page files - Page-specific metadata
- `scripts/generate-sitemap.js` - Sitemap domain

## Support

For issues or questions about:
- **Next.js**: [Next.js Documentation](https://nextjs.org/docs)
- **Decap CMS**: [Decap CMS Documentation](https://decapcms.org/docs/)
- **Tailwind CSS**: [Tailwind Documentation](https://tailwindcss.com/docs)

## License

Copyright © 2025 Sri Krishna Binding Works. All rights reserved.

---

**Sri Krishna Binding Works**
Quality Notebooks & Binding Since 1996
Vijayawada, Andhra Pradesh
