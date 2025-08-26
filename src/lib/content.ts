import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import { format } from 'date-fns';

// Types for our content
export type ContentType = 'projects' | 'blog';
export type ProjectCategory = 'financial' | 'quant' | 'dev' | 'cybersecurity';

export interface ContentItem {
  id: string;
  contentHtml: string;
  title: string;
  date: string;
  excerpt: string;
  formattedDate: string | null;
  tags?: string[];
  category?: ProjectCategory;
  featuredImage?: string;
  githubUrl?: string;
  demoUrl?: string;
  [key: string]: any;
}

// Path to the content directory
const contentDirectory = path.join(process.cwd(), 'content');

// Get content by type and category
export async function getContentByType(
  type: ContentType, 
  category?: ProjectCategory
): Promise<ContentItem[]> {
  const dir = category 
    ? path.join(contentDirectory, type, category)
    : path.join(contentDirectory, type);
    
  try {
    const filenames = fs.readdirSync(dir);
    const allContent = await Promise.all(
      filenames
        .filter((filename) => filename.endsWith('.md'))
        .map(async (filename) => {
          const id = filename.replace(/\.md$/, '');
          const filePath = path.join(dir, filename);
          const fileContents = fs.readFileSync(filePath, 'utf8');
          const { data, content } = matter(fileContents);
          
          // Process the content to HTML
          const processedContent = await remark()
            .use(html)
            .process(content);
          const contentHtml = processedContent.toString();
          
          // Format the date if it exists
          const formattedDate = data.date 
            ? format(new Date(data.date), 'MMMM d, yyyy')
            : null;
            
          return {
            id,
            contentHtml,
            title: data.title || '',
            date: data.date || new Date().toISOString(),
            excerpt: data.excerpt || content.substring(0, 200) + '...',
            formattedDate,
            tags: data.tags || [],
            category: category,
            featuredImage: data.featuredImage,
            githubUrl: data.githubUrl,
            demoUrl: data.demoUrl,
            ...data
          };
        })
    );
    
    // Sort by date, newest first
    return allContent.sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  } catch (error) {
    console.error(`Error reading content from ${dir}:`, error);
    return [];
  }
}

// Get content
export async function getContent(
  type: ContentType,
  id: string,
  category?: ProjectCategory
): Promise<ContentItem> {
  const contentPath = category
    ? path.join(contentDirectory, type, category, `${id}.md`)
    : path.join(contentDirectory, type, `${id}.md`);

  const fileContents = fs.readFileSync(contentPath, 'utf8');
  const matterResult = matter(fileContents);

  const processedContent = await remark()
    .use(html)
    .process(matterResult.content);
  const contentHtml = processedContent.toString();

  return {
    id,
    contentHtml,
    title: matterResult.data.title,
    date: matterResult.data.date,
    excerpt: matterResult.data.excerpt || '',
    formattedDate: matterResult.data.date 
      ? format(new Date(matterResult.data.date), 'MMMM d, yyyy')
      : null,
    tags: matterResult.data.tags || [],
    category: category,
    featuredImage: matterResult.data.featuredImage,
    githubUrl: matterResult.data.githubUrl,
    demoUrl: matterResult.data.demoUrl,
    ...matterResult.data
  };
}

// Get all content IDs by type and category for static generation
export function getAllContentIds(type: ContentType, category?: string): { params: { id: string } }[] {
  const contentPath = category
    ? path.join(contentDirectory, type, category)
    : path.join(contentDirectory, type);
    
  const fileNames = fs.readdirSync(contentPath);

  return fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => ({
      params: {
        id: fileName.replace(/\.md$/, ''),
      },
    }));
}

// Get all categories for a content type
export function getCategories(type: ContentType): string[] {
  const dir = path.join(contentDirectory, type);
  try {
    return fs.readdirSync(dir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);
  } catch (error) {
    console.error(`Error reading categories from ${dir}:`, error);
    return [];
  }
}
