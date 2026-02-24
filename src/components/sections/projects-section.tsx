'use client'

import { useState } from 'react';
import { projects } from '@/lib/data';
import type { Project } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';

type Category = 'All' | 'Full Stack' | 'SMM' | 'Startup';

export function ProjectsSection() {
  const [filter, setFilter] = useState<Category>('All');

  const filteredProjects = projects.filter(
    (project) => filter === 'All' || project.category === filter
  );

  const categories: Category[] = ['All', 'Full Stack', 'Startup', 'SMM'];

  return (
    <section id="projects" className="section-container bg-secondary">
      <div className="container">
        <h2 className="section-title text-center mb-4">Visionary Projects</h2>
        <p className="text-center text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          A selection of projects that demonstrate my skills in development, marketing, and entrepreneurship.
        </p>

        <div className="flex justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? 'default' : 'outline'}
              onClick={() => setFilter(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project: Project) => (
            <Card key={project.id} className="glassmorphism overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300">
              <div className="relative h-48 w-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  layout="fill"
                  objectFit="cover"
                  className="group-hover:scale-105 transition-transform duration-300"
                  data-ai-hint="technology code"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
              </div>
              <CardContent className="p-6">
                <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                <h3 className="text-xl font-bold font-headline mb-2">{project.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => <Badge key={tag} variant="outline">{tag}</Badge>)}
                </div>
                <div className="flex gap-2">
                  {project.liveUrl && (
                    <Button asChild variant="outline" size="sm">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                      </a>
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button asChild variant="ghost" size="sm">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" /> Source
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
