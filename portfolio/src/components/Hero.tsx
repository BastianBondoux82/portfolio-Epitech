
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <svg
            className="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-white transform translate-x-1/2"
            fill="currentColor"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="50,0 100,0 50,100 0,100" />
          </svg>

          <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 md:pt-16 lg:pt-20 xl:pt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Bienvenue sur mon </span>
                <span className="block text-portfolio-primary xl:inline">Portfolio </span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Découvrez mon parcours, mes expériences professionnelles, et mes compétences acquises lors de mes deux années dans le BTS SIO mais aussi à Epitech.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <Link to="/contact">
                    <Button className="w-full bg-portfolio-primary hover:bg-portfolio-secondary">
                      Me contacter
                    </Button>
                  </Link>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <Link to="/stages">
                    <Button variant="outline" className="w-full border-portfolio-primary text-portfolio-primary hover:bg-portfolio-muted">
                      Voir mes stages
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <div className="h-56 w-full bg-portfolio-secondary sm:h-72 md:h-96 lg:w-full lg:h-full">
          <div className="h-full w-full bg-gradient-to-br from-portfolio-secondary to-portfolio-primary opacity-90 flex items-center justify-center">
            <div className="text-white font-display font-bold text-4xl sm:text-5xl md:text-6xl p-8 text-center">
              <div className="animate-fade-in">
                <span className="block">Développement</span>
                <span className="block mt-2"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
