import { techStack } from '@/lib/data';
import { Card } from '@/components/ui/card';

const categoryTitles: { [key: string]: string } = {
  frontend: "Frontend",
  backend: "Backend & Database",
  tools: "Development Tools"
}

export function SkillsSection() {
  return (
    <section id="skills" className="section-container">
      <div className="container">
        <h2 className="section-title text-center mb-12">Tech Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(techStack).map(([category, skills]) => (
            <div key={category} className="space-y-6">
              <h3 className="text-2xl font-headline font-semibold text-center">{categoryTitles[category]}</h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill) => (
                  <Card key={skill.name} className="glassmorphism p-4 group hover:border-primary transition-all duration-300">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <skill.icon className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                      <p className="font-semibold text-center">{skill.name}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
