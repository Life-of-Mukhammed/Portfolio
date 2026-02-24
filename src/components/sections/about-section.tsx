import { profileData } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatedCounter } from '../animated-counter';
import { User, Briefcase, Star } from 'lucide-react';

export function AboutSection() {
  const stats = [
    { value: 50, label: 'Projects Completed', icon: Briefcase, suffix: '+' },
    { value: 10, label: 'SMM Campaigns', icon: Star, suffix: '+' },
    { value: 3, label: 'Years of Experience', icon: User, suffix: '+' },
  ];

  return (
    <section id="about" className="section-container bg-secondary">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="section-title">About Me</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {profileData.bio}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {profileData.languages.map((lang) => (
              <div key={lang.name} className="glassmorphism rounded-lg p-3 text-center">
                <p className="font-semibold">{lang.name}</p>
                <p className="text-sm text-muted-foreground">{lang.level}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="glassmorphism text-center">
              <CardHeader>
                <stat.icon className="h-10 w-10 mx-auto text-primary" />
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold font-headline">
                  <AnimatedCounter value={stat.value} />{stat.suffix}
                </p>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
