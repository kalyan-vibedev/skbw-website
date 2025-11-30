const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://skbw.com';

function getAllServices() {
  const servicesDir = path.join(__dirname, '../content/services');
  const files = fs.readdirSync(servicesDir);
  return files
    .filter(file => file.endsWith('.md'))
    .map(file => file.replace('.md', ''));
}

function getAllBlogPosts() {
  const blogDir = path.join(__dirname, '../content/blog');
  const files = fs.readdirSync(blogDir);
  return files
    .filter(file => file.endsWith('.md'))
    .map(file => file.replace('.md', ''));
}

function generateSitemap() {
  const services = getAllServices();
  const posts = getAllBlogPosts();

  const staticPages = [
    { url: '', priority: '1.0' },
    { url: '/about', priority: '0.8' },
    { url: '/services', priority: '0.9' },
    { url: '/blog', priority: '0.8' },
    { url: '/contact', priority: '0.7' },
  ];

  const servicePages = services.map(slug => ({
    url: `/services/${slug}`,
    priority: '0.8',
  }));

  const blogPages = posts.map(slug => ({
    url: `/blog/${slug}`,
    priority: '0.6',
  }));

  const allPages = [...staticPages, ...servicePages, ...blogPages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    page => `  <url>
    <loc>${DOMAIN}${page.url}</loc>
    <changefreq>weekly</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  const publicDir = path.join(__dirname, '../public');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap);
  console.log('✓ Generated sitemap.xml');
}

function generateRobotsTxt() {
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml`;

  const publicDir = path.join(__dirname, '../public');
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt);
  console.log('✓ Generated robots.txt');
}

generateSitemap();
generateRobotsTxt();
