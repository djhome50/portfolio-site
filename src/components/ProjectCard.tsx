import Link from 'next/link';
import Image from 'next/image';

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    excerpt: string;
    category: string;
    tags?: string[];
    date: string;
    formattedDate?: string | null;
    featuredImage?: string;
    githubUrl?: string;
    demoUrl?: string;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  // Format the date if it's not already formatted
  const formattedDate = project.formattedDate || new Date(project.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
      {project.featuredImage && (
        <div className="h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden relative">
          <Image 
            src={project.featuredImage}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false}
          />
        </div>
      )}
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-2">
            {project.title}
          </h3>
          <Link 
            href={`/projects/category/${project.category}`}
            className="inline-flex-shrink-0 px-3 py-1 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-100 dark:hover:bg-blue-800 transition-colors whitespace-nowrap ml-2"
          >
            {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
          </Link>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3 flex-grow">
          {project.excerpt}
        </p>
        
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.slice(0, 3).map((tag: string) => (
              <span 
                key={tag}
                className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="text-xs text-gray-500 dark:text-gray-400 self-center">
                +{project.tags.length - 3} more
              </span>
            )}
          </div>
        )}
        
        <div className="flex justify-between items-center mt-auto pt-3 border-t border-gray-100 dark:border-gray-700">
          <span 
            className="text-sm text-gray-500 dark:text-gray-400" 
            title={new Date(project.date).toISOString().split('T')[0]}
          >
            {formattedDate}
          </span>
          <Link 
            href={`/projects/${project.category}/${project.id}`}
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium inline-flex items-center group"
          >
            View details
            <svg 
              className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
