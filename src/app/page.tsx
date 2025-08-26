import Image from 'next/image';
import Link from 'next/link';
import { getContentByType } from '@/lib/content';
import { ProjectCard } from '@/components/project-card';

export default async function Home() {
  // Get the 3 most recent projects from any category
  const allProjects = await Promise.all([
    ...(await getContentByType('projects', 'financial')).map(p => ({ ...p, category: 'financial' })),
    ...(await getContentByType('projects', 'quant')).map(p => ({ ...p, category: 'quant' })),
    ...(await getContentByType('projects', 'dev')).map(p => ({ ...p, category: 'dev' })),
    ...(await getContentByType('projects', 'cybersecurity')).map(p => ({ ...p, category: 'cybersecurity' })),
  ]).then(projects => 
    projects
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 3)
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Hi, I'm <span className="text-blue-600 dark:text-blue-400">David</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10">
          I'm a passionate developer with expertise in financial technology, quantitative analysis, 
          software development, and cybersecurity.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link 
            href="/projects" 
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            View My Work
          </Link>
          <Link 
            href="/contact" 
            className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Contact Me
          </Link>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Projects</h2>
          <Link 
            href="/projects" 
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            View All Projects →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.map((project) => (
            <ProjectCard 
              key={`${project.category}-${project.id}`} 
              project={project} 
            />
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8">Skills & Expertise</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { category: 'Financial', skills: ['Algorithmic Trading', 'Risk Analysis', 'Portfolio Management', 'Quantitative Finance'] },
            { category: 'Development', skills: ['Python', 'JavaScript/TypeScript', 'React/Next.js', 'Node.js'] },
            { category: 'Data Science', skills: ['Machine Learning', 'Data Analysis', 'Data Visualization', 'SQL'] },
            { category: 'Cybersecurity', skills: ['Penetration Testing', 'Security Auditing', 'Cryptography', 'Network Security'] },
          ].map((section) => (
            <div key={section.category} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">{section.category}</h3>
              <ul className="space-y-2">
                {section.skills.map((skill) => (
                  <li key={skill} className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
