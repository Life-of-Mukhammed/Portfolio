'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { profileData, roles } from '@/lib/data';
import { ArrowDown } from 'lucide-react';

const TypingEffect = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[roleIndex];
      const updatedText = isDeleting
        ? currentRole.substring(0, text.length - 1)
        : currentRole.substring(0, text.length + 1);

      setText(updatedText);

      if (!isDeleting && updatedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && updatedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const typingSpeed = isDeleting ? 75 : 150;
    const timeout = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <span className="text-primary text-glow">{text}</span>
  );
};

export function HeroSection() {
  const scrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,#38bdf822,transparent)]"></div>
      </div>
      
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-headline tracking-tighter mb-4 fade-in-up">
            {profileData.name}
          </h1>
          <p className="text-2xl sm:text-3xl md:text-4xl font-light font-headline tracking-tight mb-8 h-12" style={{ animationDelay: '0.2s', animationFillMode: 'forwards', opacity: 0 }}
             className="fade-in-up text-2xl sm:text-3xl md:text-4xl font-light font-headline tracking-tight mb-8 h-12">
            I am a <TypingEffect />
          </p>
          <div style={{ animationDelay: '0.4s', animationFillMode: 'forwards', opacity: 0 }} className="fade-in-up">
            <Button size="lg" onClick={() => scrollTo('#projects')}>
              View My Work <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

       <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-foreground rounded-full flex justify-center p-1">
          <div className="w-1.5 h-1.5 bg-foreground rounded-full animate-[bounce_1.5s_infinite]"></div>
        </div>
      </div>
    </section>
  );
}
