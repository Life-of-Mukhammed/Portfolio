import { startupProjects, entrepreneurialStrengths, keyMessage } from '@/lib/startup-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Rocket, Lightbulb, Zap } from 'lucide-react';

export function StartupSection() {
  return (
    <section id="startups" className="section-container">
      <div className="container">
        <h2 className="section-title text-center mb-4">Startup Founder Journey</h2>
        <p className="text-center text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
          {keyMessage}
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {startupProjects.map((project, index) => (
            <Card key={index} className="glassmorphism flex flex-col group hover:-translate-y-2 transition-transform duration-300">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{project.name}</CardTitle>
                <Badge variant="secondary" className="w-fit">{project.role}</Badge>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col">
                <p className="text-muted-foreground text-sm mb-4 flex-grow">{project.description}</p>
                <div>
                  <p className="font-semibold text-sm text-primary mb-1">Impact</p>
                  <p className="text-muted-foreground text-sm">{project.impact}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-headline font-semibold text-center mb-8">Entrepreneurial Strengths</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {entrepreneurialStrengths.map((strength, index) => (
              <Badge key={index} variant="outline" className="text-base px-4 py-2 border-primary/50 text-primary-foreground bg-primary/10 hover:bg-primary/20 transition-colors">
                <Zap className="mr-2 h-4 w-4 text-accent" />
                {strength}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
