import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const servicesDirectory = path.join(process.cwd(), 'content/services');
const blogDirectory = path.join(process.cwd(), 'content/blog');

export interface Service {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  featuredImage: string;
  price?: string;
  content: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  featuredImage: string;
  content: string;
}

export function getAllServices(): Service[] {
  const fileNames = fs.readdirSync(servicesDirectory);
  const services = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(servicesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title,
        category: data.category,
        shortDescription: data.shortDescription,
        featuredImage: data.featuredImage,
        price: data.price,
        content,
      };
    });

  return services;
}

export function getServiceBySlug(slug: string): Service | null {
  try {
    const fullPath = path.join(servicesDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title,
      category: data.category,
      shortDescription: data.shortDescription,
      featuredImage: data.featuredImage,
      price: data.price,
      content,
    };
  } catch {
    return null;
  }
}

export function getAllBlogPosts(): BlogPost[] {
  const fileNames = fs.readdirSync(blogDirectory);
  const posts = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(blogDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title,
        date: data.date,
        featuredImage: data.featuredImage,
        content,
      };
    })
    .sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()));

  return posts;
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(blogDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title,
      date: data.date,
      featuredImage: data.featuredImage,
      content,
    };
  } catch {
    return null;
  }
}
