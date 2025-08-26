import { notFound } from 'next/navigation';
import { getContent, getContentByType, ContentType, ProjectCategory } from '@/lib/content';

export async function generateStaticParams() {
  const categories = ['financial', 'quant', 'dev', 'cybersecurity'];
  let allParams: { category: string; id: string }[] = [];
  
  for (const category of categories) {
    const projects = await getContentByType('projects' as ContentType, category as any);
    allParams = [
      ...allParams,
      ...projects.map(project => ({
        category,
        id: project.id
      }))
    ];
  }
  
  return allParams;
}

export default async function ProjectPage({
  params,
}: {
  params: { category: string; id: string };
}) {
  try {
    const project = await getContent('projects', params.id, params.category as ProjectCategory);
    
    return (
      <article className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
        <header className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <span className="px-3 py-1 text-sm font-medium text-blue-800 bg-blue-100 rounded-full dark:bg-blue-900 dark:text-blue-100">
              {project.category}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {project.formattedDate}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-8 leading-tight">
            {project.title}
          </h1>
          
          {project.featuredImage && (
            <div className="rounded-xl overflow-hidden mb-10 shadow-lg transform transition-all duration-300 hover:shadow-2xl">
              <img 
                src={project.featuredImage}
                alt={project.title}
                className="w-full h-auto max-h-[500px] object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
          )}
          
          <div className="flex flex-wrap gap-3 mb-10">
            {project.tags?.map((tag: string) => (
              <span 
                key={tag}
                className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 text-blue-700 dark:text-blue-300 rounded-full border border-blue-100 dark:border-blue-800/50 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
          
          {(project.demoUrl || project.githubUrl) && (
            <div className="flex flex-wrap gap-4 mb-12">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-2.5 bg-gradient-to-r from-gray-800 to-gray-700 text-white rounded-lg hover:from-gray-700 hover:to-gray-600 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
                >
                  <svg 
                    className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:-translate-x-1" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  View on GitHub
                </a>
              )}
              
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-500 hover:to-blue-400 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
                >
                  <svg 
                    className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:-translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </a>
              )}
            </div>
          )}
        </header>
        
        <div 
          className="prose dark:prose-invert max-w-none prose-lg prose-headings:font-semibold prose-a:text-blue-600 dark:prose-a:text-blue-400 hover:prose-a:text-blue-700 dark:hover:prose-a:text-blue-300 prose-a:transition-colors prose-img:rounded-xl prose-img:shadow-lg prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 dark:prose-blockquote:bg-blue-900/20 prose-blockquote:not-italic prose-blockquote:font-normal prose-blockquote:text-gray-700 dark:prose-blockquote:text-gray-300"
          dangerouslySetInnerHTML={{ __html: project.contentHtml }}
        />
        
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <a
            href="/projects"
            className="inline-flex items-center font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-all duration-200 group"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Projects
          </a>
        </div>
      </article>
    );
  } catch (error) {
    notFound();
  }
}

export async function generateMetadata({
  params,
}: {
  params: { category: string; id: string };
}) {
  try {
    const project = await getContent('projects', params.id, params.category as ProjectCategory);
    
    return {
      title: `${project.title} | My Portfolio`,
      description: project.excerpt,
      openGraph: {
        title: project.title,
        description: project.excerpt,
        type: 'article',
        publishedTime: project.date,
        tags: project.tags,
      },
    };
  } catch (error) {
    return {
      title: 'Project Not Found',
      description: 'The requested project could not be found.',
    };
  }
}
