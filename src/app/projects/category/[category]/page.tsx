import Link from 'next/link';
import { getContentByType, ProjectCategory } from '@/lib/content';
import ProjectCard from '@/components/ProjectCard';

export default async function ProjectsByCategoryPage({
  params,
}: {
  params: { category: string };
}) {
  // Validate category
  const validCategories: ProjectCategory[] = ['financial', 'quant', 'dev', 'cybersecurity'];
  const category = params.category.toLowerCase() as ProjectCategory;
  
  if (!validCategories.includes(category)) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Category not found</h1>
        <p className="text-lg mb-6">The category you're looking for doesn't exist.</p>
        <Link 
          href="/projects" 
          className="text-blue-600 hover:underline dark:text-blue-400"
        >
          &larr; Back to all projects
        </Link>
      </div>
    );
  }
  
  // Get projects for the selected category
  const projects = await getContentByType('projects', category);
  
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">
          {category.charAt(0).toUpperCase() + category.slice(1)} Projects
        </h1>
        <Link 
          href="/projects" 
          className="text-blue-600 hover:underline dark:text-blue-400"
        >
          View all projects
        </Link>
      </div>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Categories</h2>
        <div className="flex flex-wrap gap-2 mb-8">
          <CategoryFilter category="all" />
          {validCategories.map((cat) => (
            <CategoryFilter 
              key={cat} 
              category={cat} 
              active={cat === category} 
            />
          ))}
        </div>
      </div>

      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard 
              key={`${category}-${project.id}`} 
              project={{
                ...project,
                category
              }} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600 dark:text-gray-400">
            No projects found in this category.
          </p>
        </div>
      )}
    </div>
  );
}

function CategoryFilter({ 
  category, 
  active = false 
}: { 
  category: string; 
  active?: boolean;
}) {
  const href = category === 'all' 
    ? '/projects' 
    : `/projects/category/${category}`;
    
  return (
    <Link 
      href={href}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
        active 
          ? 'bg-blue-600 text-white' 
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
      }`}
    >
      {category === 'all' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1)}
    </Link>
  );
}
