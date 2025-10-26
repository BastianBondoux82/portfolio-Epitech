import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, ExternalLink, Library, MapPin, Newspaper, Rss } from 'lucide-react';
import bulletinS1 from '../images/bulletinS1.pdf';
import bulletinS2 from '../images/bulletinS2.pdf';
import certification from '../images/certif-bastian.pdf';
import bulletinBTS2S1 from '../images/Bulletin_BONDOUX_Bastian_22042005_BONDOUX_Bastian.pdf';
import bulletinBTS2S2 from '../images/Bulletin_BONDOUX_Bastian_22042005_BONDOUX_Bastian1.pdf';
import planning1erAnnee from '../images/1er année.png';
import planning2eAnnee from '../images/2è année - Copie.png';
import planning3eAnnee from '../images/3è année.png';


const Formation = () => {
  const bac = [
    {
      name: "BAC STMG",
      description: "Bac STMG avec option Mercatique au lycée Jean de Prades",
      url: "https://jean-de-prades.mon-ent-occitanie.fr/"
    },
  ];
  const bts = [
    {
      name: "BTS SIO",
      description: "BTS SIO avec option SLAM (Solutions Logicielles et Applications Métiers) au lycée Claude Nougaro",
      url: "https://0820883p.index-education.net/pronote/UrlUnique/BONDOUX%20Bastian-Semestre%202-BTS1-N-2731.pdf?S=6380708&ID=8EF01CD43F128F4082C9C34229E9CCB173936045739435"
    
    },
    

  ];

  const epitech = [
    {
    name: "Epitech",
    description: "Une école qui fait des projets informatique à plusieurs personnes",
    }
  ];

  const certif = [
    {
      name: "Certification pix",
      description: "Une certification passée sur l'informatique au cours de mon année de 2è année de BTS",
      url: "https://0820883p.index-education.net/pronote/UrlUnique/BONDOUX%20Bastian-Semestre%202-BTS1-N-2731.pdf?S=6380708&ID=8EF01CD43F128F4082C9C34229E9CCB173936045739435"
    },

  ];

  const handleClick = () => {
    window.open(bulletinS1, '_blank');
  };

  const handleClick1 = () => {
    window.open(bulletinS2, '_blank');
  };

  const handleClick2 = () => {
    window.open(certification, '_blank');
  };
  const handleClick3 = () => {
    window.open(bulletinBTS2S1, '_blank');
  };
  const handleClick4 = () => {
    window.open(bulletinBTS2S2, '_blank');
  };
  const handleClick5 = () => {
    window.open(planning1erAnnee, '_blank');
  };

  const handleClick6 = () => {
    window.open(planning2eAnnee, '_blank');
  };

  const handleClick7 = () => {
    window.open(planning3eAnnee, '_blank');
  };



  return (
    <div className="page-container min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Formation
          </h1>
          <p className="mt-4 max-w-3xl text-xl text-gray-500 mx-auto">
            Ici nous avons mon parcours scolaire depuis la terminale.
          </p>
        </div>

        <Tabs defaultValue="articles" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="articles" className="flex items-center justify-center">
              <Newspaper className="mr-2 h-4 w-4" />
              Bac
            </TabsTrigger>
            <TabsTrigger value="tools" className="flex items-center justify-center">
              <Library className="mr-2 h-4 w-4" />
              BTS SIO
            </TabsTrigger>
            <TabsTrigger value="epitech" className="flex items-center justify-center">
              <Calendar className="mr-2 h-4 w-4" />
              Epitech
            </TabsTrigger>
            <TabsTrigger value="events" className="flex items-center justify-center">
              <Calendar className="mr-2 h-4 w-4" />
              Certification
            </TabsTrigger>
          </TabsList>

          <TabsContent value="articles" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {bac.map((tool, index) => (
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
              {bts.map((tool, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{tool.name}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{tool.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="epitech" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {epitech.map((epitech, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{epitech.name}</span>
                       <button onClick={handleClick5} style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}> 1er année
                      </button>
                       <button onClick={handleClick6} style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}>2è année
                      </button>
                       <button onClick={handleClick7} style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}> 3è année
                      </button>
                    </CardTitle>
                  </CardHeader>
                 
                  <CardContent>
                    <p className="text-gray-700">{epitech.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <div className="space-y-6">
              {certif.map((tool, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle>{tool.name}</CardTitle>
                    <CardDescription className="flex items-center space-x-4">
                      <span>{tool.name}</span>
                      <button onClick={handleClick2} style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}> Ma certification
                      </button>

                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{tool.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Formation;
