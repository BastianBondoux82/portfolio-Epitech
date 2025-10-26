
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import Hero from '@/components/Hero';
import { ArrowRight, Award, BookOpen, Briefcase, Code, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, ExternalLink, Library, MapPin, Newspaper, Rss } from 'lucide-react';
import docsynthese from '../images/Tableau synthèse Bastian Bondoux-1.pdf';
import cv from '../images/CV Bastian Bondoux.pdf';


const Index = () => {
  const skills = [
    {
      title: 'Développement Web',
      icon: <Code className="h-10 w-10 text-portfolio-primary" />,
      description: 'Création de sites web responsifs et applications web modernes.'
    },
    {
      title: 'Expérience Professionnelle',
      icon: <Award className="h-10 w-10 text-portfolio-primary" />,
      description: 'Stages dans divers environnements professionnels enrichissants.'
    },
  ];

  const language = [
    {
      name: "PHP",
      description: "Langage informatique",
      url: "https://www.php.net/"
    },
    {
      name: "Java",
      description: "Langage informatique",
      url: "https://www.java.com/fr/"
    },
    {
      name: "Java script",
      description: "Langage informatique",
      url: "https://developer.mozilla.org/fr/docs/Web/JavaScript"
    },
    {
      name: "HTML/CSS",
      description: "Langage de balisage informatique",
      url: "https://openclassrooms.com/fr/courses/1603881-creez-votre-site-web-avec-html5-et-css3"
    },
  ];
  const application = [
    {
      name: "GitHub",
      description: "Pour suivre les projets open source et les dernières tendances en développement. Mais surtout travailler en équipe",
      url: "https://github.com/trending"
    },

    {
      name: "winDesign",
      description: "Pour construire une base de donnée",
      url: "https://www.win-design.com/"
    },

    {
      name: "Balsamiq",
      description: "Pour créer une maquette simple de son site",
      url: "https://balsamiq.com/"
    },

    {
      name: "PHPMyAdmin",
      description: "Pour héberger la base de donnée de son site",
      url: "https://www.phpmyadmin.net/"
    },

    {
      name: "Apache NetBeans",
      description: "Pour faire une interface graphique",
      url: "https://netbeans.apache.org/front/main/index.html"
    },
    {
      name: "Adobe XD",
      description: "Créer une interface graphique pour un site web (utilisé lors de mon stage de 2è année de BTS)",
      url: "https://helpx.adobe.com/fr/xd/get-started.html"
    },
    {
      name: "Visual Studio Code",
      description: "Très utile pour coder, à ce jour le meilleur outil pour coder n'importe quel langage",
      url: "https://code.visualstudio.com/"
    },
    {
      name: "Canva",
      description: "Pour créer des diapositives de présentation, des logos, des images etc",
      url: "https://www.canva.com/fr_fr/"
    },
    {
      name: "WampServer",
      description: "un environnement de développement web sous Windows qui permet de créer, tester et gérer des applications web localement, le nom WAMP est un acronyme pour Windows, Apache, MySQL, PHP",
      url: "https://www.wampserver.com/"
    },
    {
      name: "PgAdmin",
      description: "pgAdmin est un outil graphique libre et open-source permettant de gérer et d’administrer les bases de données PostgreSQL",
      url: "https://www.pgadmin.org/"
    },




  ];

  const techEvents = [
    {
      name: "document de synthèse",
      description: "Voici mon document de synthèse pour cette année"
    }
  ];
  const techEvents2 = [
    {
      name: "Mon CV",
      description: "Voici mon CV, si ça vous intéresse, vous n'avez qu'à cliquer sur le bouton et vous pourrez accéder au CV"
    }
  ];

  const handleClick = () => {
    window.open(docsynthese, '_blank');
  };

  const handleClick2 = () => {
    window.open(cv, '_blank');
  };

  return (
    <div className="page-container min-h- screen">
      <Hero />

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              A propos de moi
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Bonjour, je m'appelle Bastian Bondoux, j'ai 20 ans, actuellement étudiant à Epitech pour faire une licence puis partir en Master.
              J'ai toujours aimé l'informatique et après mon BTS, je savais que je voulais me diriger dans l'informatique, Epitech me semblait la meilleure solution
              après mon BTS. L'idée de faire des projets me plaisait énormément. Je ne sais pas encore ce que je voudrais vraiment devenir en tant que développeur.
            </p>
          </div>
        </div>
      </section >

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Application et language
            </h2>
          </div>
        </div>
      </section>

      <Tabs defaultValue="articles" className="max-w-5xl mx-auto">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="articles" className="flex items-center justify-center">
            <Newspaper className="mr-2 h-4 w-4" />
            Langage
          </TabsTrigger>
          <TabsTrigger value="tools" className="flex items-center justify-center">
            <Library className="mr-2 h-4 w-4" />
            Application
          </TabsTrigger>
          <TabsTrigger value="events" className="flex items-center justify-center">
            <Calendar className="mr-2 h-4 w-4" />
            Document Synthèse
          </TabsTrigger>
        </TabsList>

        <TabsContent value="articles" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {language.map((tool, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{tool.name}</span>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-portfolio-primary hover:text-portfolio-secondary"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{tool.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tools" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {application.map((tool, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{tool.name}</span>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-portfolio-primary hover:text-portfolio-secondary"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{tool.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="events" className="space-y-6">
          <div className="space-y-6">
            {techEvents2.map((event, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>{event.name}</CardTitle>
                  <CardDescription className="flex items-center space-x-4">
                    <button onClick={handleClick2} style={{
                      padding: '10px 20px',
                      backgroundColor: '#007bff',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}>Voici mon CV</button>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>



      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Mes Compétences
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Découvrez mes différents domaines d'expertise et compétences.
            </p>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center">
                      <div className="mb-4 p-3 rounded-full bg-portfolio-muted">
                        {skill.icon}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{skill.title}</h3>
                      <p className="text-gray-500 text-center">{skill.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>




      <section className="py-12 bg-portfolio-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Explorer Mon Portfolio
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Naviguez à travers les différentes sections pour en savoir plus sur mon parcours.
            </p>
          </div>

          <div className="mt-10 grid gap-6 grid-cols-1 md:grid-cols-3">
            <Link to="/stages" className="group">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow flex flex-col h-full">
                <Briefcase className="h-8 w-8 text-portfolio-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Stages</h3>
                <p className="text-gray-600 mb-4 flex-grow">Découvrez mes expériences professionnelles et les compétences que j'ai développées.</p>
                <div className="flex items-center text-portfolio-primary group-hover:text-portfolio-secondary transition-colors">
                  <span>En savoir plus</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            <Link to="/projet" className="group">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow flex flex-col h-full">
                <Code className="h-8 w-8 text-portfolio-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Projets</h3>
                <p className="text-gray-600 mb-4 flex-grow">Si vous voulez pouvoir voir mes projets que j'ai pu faire tout au long de mon année de BTS2.</p>
                <div className="flex items-center text-portfolio-primary group-hover:text-portfolio-secondary transition-colors">
                  <span>En savoir plus</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
            <Link to="/formation" className="group">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow flex flex-col h-full">
                <BookOpen className="h-8 w-8 text-portfolio-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Formation</h3>
                <p className="text-gray-600 mb-4 flex-grow">Voici les formations que j'ai pu faire tout au long de mon année scolaire</p>
                <div className="flex items-center text-portfolio-primary group-hover:text-portfolio-secondary transition-colors">
                  <span>En savoir plus</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
            <Link to="/contact" className="group">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow flex flex-col h-full">
                <Mail className="h-8 w-8 text-portfolio-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Contact</h3>
                <p className="text-gray-600 mb-4 flex-grow">Vous souhaitez me contacter ? Oui c'est possible, n'hésitez pas je vous répondrai, dès que je verrai votre demande !</p>
                <div className="flex items-center text-portfolio-primary group-hover:text-portfolio-secondary transition-colors">
                  <span>En savoir plus</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div >
  );
};

export default Index;
