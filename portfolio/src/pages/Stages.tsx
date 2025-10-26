import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Building, Calendar, MapPin } from 'lucide-react';
import stages from '../images/Compte rendu stage développement 6 janvier-1.pdf';
import ficheStage from '../images/20250524_102915.jpg';
import ficheStage2 from '../images/20250524_102901.jpg';

const Stages = () => {
  const stage = [
    {
      title: "Stage 2è année BTS SIO",
      company: "INP",
      location: "Labège, France",
      period: "6 Janvier 2025 - 14 février 2025",
      description: "Début d'une application sous React JS qui permet de convertir du MathJax en fraction classique pour des mathématiques.",
      skills: ["JavaScript", "Nivo", "React", "Adobe"],
      achievements: [
        "Réinitialisation d'un ordinateur sous Ubuntu",
        "Début d'une application sous React js pour faire de la conversion",
        "Intervention pour des ordinateurs dans la salle TP"
      ]
    },
  ];

  const stage1 = [
    {
      title: "Stage 1ere année BTS SIO",
      company: "EDF",
      location: "Agen, France",
      period: "27 Mai 2024 - 28 Juin 2024",
      description: "Analyse de code d'un site, modification d'un site ancien pour l'améliorer.",
      skills: ["PHP", "Symphony", "Oracle VirtualBox"],
      achievements: [
        "Rénover la structure d'un site ancien",
        "Requete en base de donnée sur une machine virtuelle",
      ]
    }
  ];
  const handleClick = () => {
    window.open(stages, '_blank');
  };

  const handleClick1 = () =>{
    window.open(ficheStage, '_blank');
  }

  const handleClick2 = () =>{
    window.open(ficheStage2, '_blank');
  }

  return (
    <div className="page-container min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Mes Expériences de Stage
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Découvrez mon parcours professionnel à travers mes différentes expériences de stage.
          </p>
        </div>

        {stage1.map((stage, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-r from-portfolio-primary to-portfolio-secondary text-white">
                <CardTitle className="text-2xl">{stage.title}</CardTitle>
                <CardDescription className="text-white opacity-90 flex flex-col sm:flex-row sm:space-x-6 space-y-2 sm:space-y-0">
                  <span className="flex items-center">
                    <Building className="w-4 h-4 mr-2" />
                    {stage.company}
                  </span>
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    {stage.location}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {stage.period}
                  </span>

                  <button onClick={handleClick1} style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}>Attestation Stage 1er année</button>
                 
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-gray-700 mb-6">{stage.description}</p>
                
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Compétences utilisées</h3>
                  <div className="flex flex-wrap gap-2">
                    {stage.skills.map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-portfolio-muted text-portfolio-primary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Réalisations</h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    {stage.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            
          ))}

        <div className="space-y-12">
          {stage.map((stage, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-r from-portfolio-primary to-portfolio-secondary text-white">
                <CardTitle className="text-2xl">{stage.title}</CardTitle>
                <CardDescription className="text-white opacity-90 flex flex-col sm:flex-row sm:space-x-6 space-y-2 sm:space-y-0">
                  <span className="flex items-center">
                    <Building className="w-4 h-4 mr-2" />
                    {stage.company}
                  </span>
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    {stage.location}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {stage.period}
                  </span>
                  <button onClick={handleClick} style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}>Compte rendu stage 2è année</button>
                  <button onClick={handleClick2} style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}>Attestation stage 2è année</button>
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-gray-700 mb-6">{stage.description}</p>
                
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Compétences utilisées</h3>
                  <div className="flex flex-wrap gap-2">
                    {stage.skills.map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-portfolio-muted text-portfolio-primary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Réalisations</h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    {stage.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            
          ))}
          

          
          
        </div>
      </div>
    </div>
  );
};

export default Stages;
