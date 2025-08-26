import Link from 'next/link';
import Image from 'next/image';

export function ProjectCard({ project }: { project: any }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      {project.featuredImage && (
        <div className="h-48 relative">
          <Image
            src={project.featuredImage}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {project.title}
          </h3>
          {project.category && (
            <span className="inline-block px-2 py-1 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full dark:bg-blue-900 dark:text-blue-100">
              {project.category}
            </span>
          )}
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
          {project.excerpt}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags?.map((tag: string) => (
            <span 
              key={tag}
              className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {project.formattedDate}
          </span>
          <Link 
            href={`/projects/${project.category}/${project.id}`}
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
          >
            Read more →
          </Link>
        </div>
      </div>
    </div>
  );
}
