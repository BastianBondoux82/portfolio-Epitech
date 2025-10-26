
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, ExternalLink, Library, MapPin, Newspaper, Rss, BookOpen } from 'lucide-react';
import grille from '../images/grille.png';
import docsynthese from '../images/doc veille.pdf';

const VeilleTechnologique = () => {
  const definition = [
    {
      title: "Definition d'un framework web",
      date: "2 décembre 2024",
      readTime: "8 min",
      description: "Un framework est une boite à outils pour un développeur web. Frame signifie un cadre et work se traduit par travail. Un framework contient des composants autonomes qui permettent de faciliter le développement d'un site web ou d'une application. Exemple de framework, nous avons angular, Vue js, codeIgniter, Symphony. ",
      categories: ["Definition", "Framework"],
      url: "https://www.pure-illusion.com/lexique/definition-de-framework#",
      source: "Pure illusion"
    }
  ]
  const definition2 = [
    {
      title: "Definition d'une bibliothèque",
      date: "2 décembre 2024",
      readTime: "8 min",
      description: "Une librairie (ou ''bibliothèque'') en développement logiciel est un ensemble de fonctions, composants ou modules réutilisables qui permettent de faciliter et d’accélérer le développement d'applications. Contrairement à un framework, une librairie laisse plus de liberté au développeur sur l'architecture générale de l'application. Exemple de bibliothèque, nous avons React, inferno, Solid JS, Svelte.",
      categories: ["Definition", "Librairie"],
      url: "",
      source: "Definition librairie"
    }
  ]
  const definition3 = [
    {
      title: "Voici la différence entre un framework et une bibliothèque",
      date: "2 décembre 2024",
      description: "En résumé, un framework est un cadre de développement qui dicte l'architecture de votre application, tandis qu'une librairie est un ensemble d'outils flexibles que vous pouvez utiliser selon vos besoins. Les frameworks proposent une architecture de développement d'application et offrent une structure prédéfinie, tandis que les librairies offrent une plus grande flexibilité et ne contraignent pas l'architecture de l'application. En utilisant un framework, les développeurs peuvent gagner du temps en suivant une structure cohérente et des outils préconçus, tandis qu'avec une librairie, ils peuvent sélectionner les outils spécifiques dont ils ont besoin sans être contraints par une architecture spécifique.",
      categories: ["Différence", "Framework", "Librairie"],
      url: "https://www.wildcodeschool.com/initiation-d%C3%A9veloppement-web-framework-et-librairies",
      source: "Wild code School"
    }
  ]
  const techArticles = [
    {
      title: "Qu'est ce que c'est React ?",
      date: "2 décembre 2024",
      readTime: "8 min",
      description: "React.js est une bibliothèque JavaScript utilisée pour construire des interfaces utilisateur.",
      categories: ["React", "Développement Web", "JavaScript"],
      url: "https://kinsta.com/fr/base-de-connaissances/qu-est-react-js/",
      source: "Kinsta"
    }
  ];

  const techArticles2 = [
    {
      title: "Pourquoi utiliser react ?",
      date: "2 décembre 2024",
      readTime: "10 min",
      description: "React est facile à prendre en main, beaucoup de documentation dessus, pas besoin d'actualiser la page pour la mettre à jour (elle se met à jour toute seule)",
      categories: ["React", "JavaScript", "Front-End"],
      url: "https://kinsta.com/fr/base-de-connaissances/qu-est-react-js/",
      source: "Kinsta"
    }
  ];
 



  const techTools = [
    {
      title: "Qui sont Angular et Vue.js les principaux concurrents de React",
      date: "10 janvier 2024",
      readTime: "20 minutes",
      description: "Angular est un framework JavaScript open-source développé par Google conçu pour créer des applications web modernes, dynamiques et performantes. Vue.js est un framework JavaScript extrêmement modulaire, offrant la possibilité d'utiliser uniquement certaines parties de la librairie, puis d'ajouter d'autres fonctionnalités au fur et à mesure des besoins",
      categories: ["Angular", "Vue JS", "Concurrents"],
      url: "https://dyma.fr/formations/angular?campaignId=18785604935&device=c&utm_source=google&gad_source=1&gad_campaignid=22208096132&gclid=CjwKCAjw3MXBBhAzEiwA0vLXQdmsMh_MzZDgXwSlQ-I1NAAU08yyD7Qy8I7MNb_BpCHqcR18-WVIChoCp44QAvD_BwE",
      url1: "https://dyma.fr/formations/vue-js?campaignId=18785604935&device=c&utm_source=google&gad_source=1&gad_campaignid=22208096132&gclid=CjwKCAjw3MXBBhAzEiwA0vLXQWP78l9Wn6aZLOZsoVT-u1-Bm72SF9E0eD0ISPY-Kjd-H71ojTmvMBoCO6IQAvD_BwE",
      source: "Dyma"
    },

  ];
 

  const techEvents = [
    {
      name: "La différence entre React et ses concurrents",
      description: "Déjà pour commencer, il y a une grosse différence entre React et ses concurrents puisque React est une bibliothèque tandis que ses concurrents sont des frameworks",
      url: "https://dyma.fr/blog/quel-framework-choisir-angular-vue-js-ou-react/?campaignId=18785604935&device=c&utm_source=google&gad_source=1&gad_campaignid=22208096132&gclid=CjwKCAjw3MXBBhAzEiwA0vLXQeftR9lkHdRIHbECkd2if5e-1oTTipD2yZ4XgN-icP-s167NC_FZ6hoCHZkQAvD_BwE"

    },

  ];

  const techEvents2 = [
    {
      name: "Avantages et inconvénients de la bibliothèque React",
      description: "Les avantages d'utiliser une bibliothèque React sont qu'elle est simple et flexible, étant une librairie et non un framework, elle offre une plus grande liberté dans sa manière pour structurer un projet, elle dispose d'une grande communauté, c'est la librairie la plus utilisé par des développeurs selon StackOverFlow, ensuite elle permet d'avoir un code très modulable, elle permet de créer des composants réutilisables qui sont des blocs de codes autonomes, ce qui permet d'améliorer la cohérence du code et faciliter sa maintenabilité sur le long terme. Pour finir elle met à jour seulement ce dont elle a besoin et donc qui est nécessaire, cet atout permet d'avoir des performances optimales pour les mises à jour d'interface. Maintenant ses inconvéients, pour commencer il est long de maitriser cette librairie, en effet les concepts comme le JSX ou la gestion de states peuvent être déroutant pour un débutant, reactJS ne gère que les couches d’interface utilisateur de l’application, vous devrez donc utiliser d’autres outils pour les autres parties du développement.",
      url: "https://believemy.com/fr/r/react-vs-angular-differences-avantages-et-inconvenients-en-2025",
      url1: "https://kinsta.com/fr/blog/vue-vs-react/#inconvnients-de-vue-par-rapport--react"
    }
  ]

  const techEvents3 = [
    {
      name: "Avantages et inconvénients d'un framework",
      description: "Le framework permet un gain de temps et de l'efficacité pour les développeurs, le développeur n'est donc pac contraint de développer le support de A à Z, les frameworks permettent une réutilisation de code encourageant, il peut se concentrer sur la réalisation de tâches spécifiques, les frameworks backend permettent également une sécurité renforcée, les frameworks permettent l’adoption de bonnes pratique grâce à des architectures bien structurées comme le modèle MVC (Modèle-Vue-Contrôleur) pour une maintenance simplifiée, le frontend, on voit l’amélioration de structures et d’organisation grâce à la gestion du code JavaScript. Imposant souvent des conventions structurées comme le modèle de composant. Les frameworks apportent l’avantage d’une véritable communauté et d’une grande documentation. Les frameworks populaires bénéficient d’une grande communauté d’utilisateurs et de développeurs, maintenant nous allons passer aux inconvénients, pour commencer un framework suppose une complexité initiale, meme si ils utilisent des langages connus, ils peuvent être difficiles à apprendre surtout pour les débutants, on peut y voire une certaine rigidité et un manque de personnalisation, un framework augmente également l'incertitude sur la capacité de maintenir un projet dans le temps, le code sera grandement dépendant de sa solvabilité, pour finir un framework impose une contrainte de poids, les composants prennent une place dès le début du projet.",
      url: "https://hello-pomelo.com/articles/les-frameworks-avantages-et-inconvenients/"
    }
  ]

  const handleClick = () => {
    window.open(grille, '_blank');
  };

  const handleClick2 = () => {
    window.open(docsynthese, '_blank');
  };


  return (
    <div className="page-container min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Veille technologique sur React
          </h1>
          <p className="mt-4 max-w-3xl text-xl text-gray-500 mx-auto">
            Frameworks (ou bibliothèque) javaScript modernes (les tendances et comparaisons) nous allons comparer React à ses concurrents (tel que Angular ou Vue.js)
          </p>
          <p className="mt-4 max-w-3xl text-xl text-gray-500 mx-auto">
            Déjà pour commencer nous allons voir ce qu'est une veille technologique, une veille technologique est une activité consistant à se tenir informé des innovations dans un secteur déterminé, elle permet d'identifier des innovations techniques, de nouveaux produits/services ou concurrents, ou encore de nouvelles connaissances issues de la recherche académique
          </p>
        </div>

        <Tabs defaultValue="articles" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="definition" className="flex items-center justify-center">
              <Newspaper className="mr-2 h-4 w-4" />
              Definiton
            </TabsTrigger>
            <TabsTrigger value="articles" className="flex items-center justify-center">
              <Newspaper className="mr-2 h-4 w-4" />
              React
            </TabsTrigger>
            <TabsTrigger value="tools" className="flex items-center justify-center">
              <Library className="mr-2 h-4 w-4" />
              Ses concurrents
            </TabsTrigger>
            <TabsTrigger value="events" className="flex items-center justify-center">
              <BookOpen className="mr-2 h-4 w-4" />
              Comparaison
            </TabsTrigger>
            
          </TabsList>


          <TabsContent value="definition" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {definition.map((definition, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow h-full flex flex-col">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{definition.title}</CardTitle>
                    <CardDescription className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center">
                        <Clock className="mr-1 h-3 w-3" />
                        {definition.readTime}
                      </span>
                      <a
                        href={definition.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-portfolio-primary hover:text-portfolio-secondary"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-gray-700">{definition.description}</p>
                  </CardContent>
                  <CardFooter className="pt-3 flex flex-col items-start space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {definition.categories.map((category, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs bg-portfolio-muted text-portfolio-primary border-none">
                          {category}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center">
                      <Rss className="mr-1 h-3 w-3" />
                      Source: {definition.source}
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="definition" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {definition2.map((definition, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow h-full flex flex-col">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{definition.title}</CardTitle>
                    <CardDescription className="flex items-center justify-between text-sm text-gray-500">
                     
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-gray-700">{definition.description}</p>
                  </CardContent>
                  <CardFooter className="pt-3 flex flex-col items-start space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {definition.categories.map((category, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs bg-portfolio-muted text-portfolio-primary border-none">
                          {category}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center">
                      <Rss className="mr-1 h-3 w-3" />
                      Source: {definition.source}
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="definition" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {definition3.map((definition, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow h-full flex flex-col">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{definition.title}</CardTitle>
                    <CardDescription className="flex items-center justify-between text-sm text-gray-500">
                      <a
                        href={definition.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-portfolio-primary hover:text-portfolio-secondary"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-gray-700">{definition.description}</p>
                  </CardContent>
                  <CardFooter className="pt-3 flex flex-col items-start space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {definition.categories.map((category, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs bg-portfolio-muted text-portfolio-primary border-none">
                          {category}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center">
                      <Rss className="mr-1 h-3 w-3" />
                      Source: {definition.source}
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="articles" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {techArticles.map((article, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow h-full flex flex-col">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{article.title}</CardTitle>
                    <CardDescription className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="mr-1 h-3 w-3" />
                        {article.date}
                      </span>
                      <span className="flex items-center">
                        <Clock className="mr-1 h-3 w-3" />
                        {article.readTime}
                      </span>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-portfolio-primary hover:text-portfolio-secondary"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <button onClick={handleClick} style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}></button>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-gray-700">{article.description}</p>
                  </CardContent>
                  <CardFooter className="pt-3 flex flex-col items-start space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {article.categories.map((category, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs bg-portfolio-muted text-portfolio-primary border-none">
                          {category}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center">
                      <Rss className="mr-1 h-3 w-3" />
                      Source: {article.source}
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="articles" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {techArticles2.map((article, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow h-full flex flex-col">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{article.title}</CardTitle>
                    <CardDescription className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="mr-1 h-3 w-3" />
                        {article.date}
                      </span>
                      <span className="flex items-center">
                        <Clock className="mr-1 h-3 w-3" />
                        {article.readTime}
                      </span>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-portfolio-primary hover:text-portfolio-secondary"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-gray-700">{article.description}</p>
                  </CardContent>
                  <CardFooter className="pt-3 flex flex-col items-start space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {article.categories.map((category, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs bg-portfolio-muted text-portfolio-primary border-none">
                          {category}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center">
                      <Rss className="mr-1 h-3 w-3" />
                      Source: {article.source}
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tools" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {techTools.map((tool, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow h-full flex flex-col">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{tool.title}</CardTitle>
                    <CardDescription className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="mr-1 h-3 w-3" />
                        {tool.date}
                      </span>
                      <span className="flex items-center">
                        <Clock className="mr-1 h-3 w-3" />
                        {tool.readTime}
                      </span>
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-portfolio-primary hover:text-portfolio-secondary"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <a
                        href={tool.url1}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-portfolio-primary hover:text-portfolio-secondary"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-gray-700">{tool.description}</p>
                  </CardContent>
                  <CardFooter className="pt-3 flex flex-col items-start space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {tool.categories.map((category, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs bg-portfolio-muted text-portfolio-primary border-none">
                          {category}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center">
                      <Rss className="mr-1 h-3 w-3" />
                      Source: {tool.source}
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          

          <TabsContent value="events" className="space-y-6">
            <div className="space-y-6">
              {techEvents.map((event, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle>{event.name}</CardTitle>
                    <CardDescription className="flex items-center space-x-4">
                      <a
                        href={event.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-portfolio-primary hover:text-portfolio-secondary"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{event.description}</p>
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
                      <a
                        href={event.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-portfolio-primary hover:text-portfolio-secondary"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                       <a
                        href={event.url1}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-portfolio-primary hover:text-portfolio-secondary"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{event.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <div className="space-y-6">
              {techEvents3.map((event, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle>{event.name}</CardTitle>
                    <CardDescription className="flex items-center space-x-4">
                      <a
                        href={event.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-portfolio-primary hover:text-portfolio-secondary"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <button onClick={handleClick2} style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}></button>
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
      </div>
    </div>
  );
};

export default VeilleTechnologique;
