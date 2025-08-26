import Link from 'next/link';
import { getContentByType } from '@/lib/content';
import { ProjectCategory } from '@/lib/content';
import { Metadata } from 'next';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Projects | My Portfolio',
  description: 'Explore my portfolio of projects across different categories including web development, data science, and more.',
};

export default async function ProjectsPage() {
  // Define valid project categories
  const categories: ProjectCategory[] = ['financial', 'quant', 'dev', 'cybersecurity'];
  
  // Fetch all projects from all categories
  const allProjects = await Promise.all(
    categories.map(category => 
      getContentByType('projects', category)
        .then(projects => projects.map(project => ({
          ...project,
          category,
          formattedDate: new Date(project.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })
        })))
    )
  ).then(projects => projects.flat().sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  ));

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">My Projects</h1>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Categories</h2>
        <div className="flex flex-wrap gap-2 mb-8">
          <CategoryFilter category="all" active={true} />
          {categories.map(category => (
            <CategoryFilter 
              key={category} 
              category={category} 
              count={allProjects.filter(p => p.category === category).length}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allProjects.map((project) => (
          <ProjectCard key={`${project.category}-${project.id}`} project={project} />
        ))}
      </div>
    </div>
  );
}

function CategoryFilter({ 
  category, 
  active = false,
  count
}: { 
  category: string; 
  active?: boolean;
  count?: number;
}) {
  const displayName = category === 'all' 
    ? 'All' 
    : category.charAt(0).toUpperCase() + category.slice(1);
    
  const href = category === 'all' 
    ? '/projects' 
    : `/projects/category/${category}`;
    
  return (
    <Link 
      href={href}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
        active 
          ? 'bg-blue-600 text-white' 
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
      }`}
    >
      <span>{displayName}</span>
      {count !== undefined && (
        <span className={`text-xs px-2 py-0.5 rounded-full ${
          active 
            ? 'bg-white/20' 
            : 'bg-gray-200 dark:bg-gray-700'
        }`}>
          {count}
        </span>
      )}
    </Link>
  );
}

