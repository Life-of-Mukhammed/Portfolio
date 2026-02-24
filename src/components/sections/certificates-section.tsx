import { certificates, recognitions } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, CheckCircle, Rocket, Zap, Languages } from 'lucide-react';

export function CertificatesSection() {
  return (
    <section id="certificates" className="section-container">
      <div className="container">
        <h2 className="section-title text-center mb-4">Certificates & Recognition</h2>
        <p className="text-center text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
          A showcase of my professional certifications, recognitions, and commitment to continuous learning in development, marketing, and entrepreneurship.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {certificates.map((cert, index) => (
            <Card key={index} className="glassmorphism group transform hover:-translate-y-2 transition-transform duration-300 flex flex-col border-2 border-transparent hover:gradient-border">
              <CardHeader className="flex-row items-start gap-4 pb-4">
                <div className="p-3 bg-primary/10 rounded-full border-2 border-primary/30 animate-pulse-glow">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl font-headline">{cert.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{cert.issuer} - {cert.year}</p>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex col justify-between">
                <p className="text-muted-foreground mb-4 text-sm">{cert.description}</p>
                <div>
                  <h4 className="font-semibold mb-2 text-sm text-foreground/80">Skills Validated:</h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills_validated.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recognitions.map((rec, index) => {
            let icon;
            switch(rec.type) {
              case 'Professional Milestone': icon = <Zap className="h-6 w-6 text-primary" />; break;
              case 'Marketing Achievement': icon = <Rocket className="h-6 w-6 text-primary" />; break;
              case 'Global Communication Skill': icon = <Languages className="h-6 w-6 text-primary" />; break;
              default: icon = <CheckCircle className="h-6 w-6 text-primary" />; break;
            }

            return (
              <div key={index} className="text-center bg-card/50 p-6 rounded-lg border border-border">
                <div className="mb-3 flex justify-center">{icon}</div>
                <h4 className="font-semibold text-lg mb-1">{rec.title}</h4>
                <p className="text-sm text-muted-foreground">{rec.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
