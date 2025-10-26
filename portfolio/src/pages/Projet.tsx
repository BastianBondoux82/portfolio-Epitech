import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Building, Calendar, MapPin } from 'lucide-react';
import ficheProj1 from '../images/Documentation Amset.pdf';
import ficheProj2 from '../images/Documentation AP4 Amset.pdf';
import ficheAttendue from '../images/AP3 - Amset - Gestion missions SSII.pdf';
import pasEncorfait from '../images/pas-fait.webp'

const Stages = () => {
    const proj2 = [
        {
            title: "Atelier Professionnel 4",
            company: "Amset",
            location: "Caussade, France",
            period: "3 Mars 2025 - 9 Mai 2025",
            description: "Création d'un site interface cliente pour Amset",
            skills: ["Apache Netbeans", "Java", "GitHub", "WampServer"],
            achievements: [
                "Création d'un site en interface graphique avec Apache Netbeans"
            ]
        },
    ];

    const proj3 = [
        {
            title: "Application de recherche d'emploi",
            company: "Pot l'Emploi",
            location: "Toulouse, France",
            period: "29 Septembre 2025 - 12 Octobre 2025",
            description: "Création d'un site avec Django, un site qui met en place des recherches d'emplois, les candidats postulent et les entreprises mettent des offres d'emplois",
            skills: ["Django", "Html/CSS", "GitHub", "Python"],
            achievements: [
                "Découverte totale sur Django",
                "Meilleure maitrise de GitHub",
                "Amélioration de mes capacités sur le langage python",
            ]
        },
    ];

    const proj1 = [
        {
            title: "Atelier Professionel 3",
            company: "Amset",
            location: "Caussade, France",
            period: "13 Septembre 2024 - 13 décembre 2024",
            description: "Création d'un site avec le framework codeigniter 4",
            skills: ["PHP", "CodeIgniter", "WinDesign", "WampServer", "GitHub"],
            achievements: [
                "Découverte du modèle MVC avec codeIgniter",
                "Développer mes compétences en php",
            ]
        }
    ];
    const handleClick1 = () => {
        window.open(ficheProj1, '_blank');
    };

    const handleClick = () => {
        window.open(ficheProj2, '_blank');
    }
    const handleClick2 = () => {
        window.open(ficheAttendue, '_blank');
    }

    const handleClick3 = () => {
        window.open(pasEncorfait, '_blank');
    }


    return (
        <div className="page-container min-h-screen py-12 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        Mes projets professionnels au cours de cette année
                    </h1>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        Découvrez mes projets professionnels que j'ai pu faire cette année lors du premier et second semestre.
                    </p>
                </div>

                {proj1.map((stage, index) => (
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

                                <button onClick={handleClick2} style={{
                                    padding: '10px 20px',
                                    backgroundColor: '#007bff',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '5px',
                                    cursor: 'pointer'
                                }}>Expression besoin</button>

                                <button onClick={handleClick1} style={{
                                    padding: '10px 20px',
                                    backgroundColor: '#007bff',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '5px',
                                    cursor: 'pointer'
                                }}>Documentation</button>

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
                    {proj2.map((stage, index) => (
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
                                    }}>Documentation</button>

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
                <div className="space-y-12">
                    {proj3.map((stage, index) => (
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
                                    <button onClick={handleClick3} style={{
                                        padding: '10px 20px',
                                        backgroundColor: '#007bff',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '5px',
                                        cursor: 'pointer'
                                    }}>Documentation</button>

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