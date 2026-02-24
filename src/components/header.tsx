'use client'

import Link from 'next/link'
import { Button } from './ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetClose } from './ui/sheet'
import { Menu, Code } from 'lucide-react'
import { useState } from 'react'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const scrollTo = (selector: string, isMobile: boolean = false) => {
    const element = document.querySelector(selector)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    if (isMobile) {
      setIsSheetOpen(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2" onClick={(e) => {e.preventDefault(); scrollTo('#home')}}>
          <Code className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline hidden sm:inline-block">Venture Canvas</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map(({ href, label }) => (
            <a key={label} href={href} onClick={(e) => { e.preventDefault(); scrollTo(href) }} className="transition-colors hover:text-primary">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end">
          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="grid gap-6 text-lg font-medium mt-8">
                  <Link href="/" className="flex items-center gap-2 text-lg font-semibold mb-4">
                    <Code className="h-6 w-6 text-primary" />
                    <span className="font-bold font-headline">Venture Canvas</span>
                  </Link>
                  {navLinks.map(({ href, label }) => (
                     <a key={label} href={href} onClick={(e) => { e.preventDefault(); scrollTo(href, true) }} className="transition-colors hover:text-primary">
                      {label}
                    </a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
          <Button asChild className="hidden md:flex ml-4">
             <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }}>
              Get in Touch
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
