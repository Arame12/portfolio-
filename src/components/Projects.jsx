// 📦 IMPORTATIONS
import React from 'react';
import { ExternalLink } from 'lucide-react';

// 🎨 COMPOSANT PROJETS
function Projects() {
  
  // 📊 DONNÉES DES PROJETS (basés sur votre CV)
  const projects = [
    {
      title: "Plateforme de Gestion de Parkings",
      description: "Projet de fin d'études - Application complète pour gérer les places de parking avec système de réservation et paiement en ligne.",
      tech: ["Laravel", "Angular", "MySQL"],
      color: "from-cyan-500 to-blue-500",
      date: "2024-2025",
      type: "Projet académique"
    },
    {
      title: "Système de Supervision IT",
      description: "Mise en place d'une infrastructure complète de supervision pour monitorer serveurs, réseaux et applications en temps réel.",
      tech: ["Zabbix", "Prometheus", "Grafana", "Docker"],
      color: "from-purple-500 to-pink-500",
      date: "2024-2025",
      type: "Projet technique"
    },
    {
      title: "Gestion de Papiers Administratifs",
      description: "Système d'organisation et de suivi des documents administratifs avec interface intuitive et recherche avancée.",
      tech: ["Laravel 12", "MySQL", "Bootstrap"],
      color: "from-orange-500 to-red-500",
      date: "Août-Oct 2025",
      type: "Stage"
    },
    {
      title: "Sécurité & Chiffrement",
      description: "Implémentation de solutions de sécurité incluant chiffrement RSA et configuration de serveurs sécurisés (SSH, RDP, VPN).",
      tech: ["Python", "Linux", "SSH", "VPN"],
      color: "from-green-500 to-teal-500",
      date: "2024-2025",
      type: "Travaux pratiques"
    },
    {
      title: "Application Météo",
      description: "Développement d'une application web permettant de rechercher la météo en temps réel d'une ville avec affichage de la température, de l'humidité et des conditions climatiques.",
      tech: ["React", "Tailwind CSS", "API OpenWeather", "Vercel"],
      color: "from-blue-500 to-cyan-500",
      date: "2026",
      type: "Projet web"
},

  ];
  
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-slate-950 text-white">
      
      <div className="max-w-6xl w-full">
        
        {/* 🏷️ TITRE */}
        <h2 className="text-5xl md:text-6xl font-bold mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Mes Projets
        </h2>
        
        {/* 📋 GRILLE DE PROJETS */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* 2 colonnes sur tablette+, 1 colonne sur mobile */}
          
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="group relative bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 overflow-hidden"
            >
              {/* 
                group : permet d'appliquer des styles aux enfants au survol
                relative : pour positionner les effets en absolu
                overflow-hidden : cache les débordements
              */}
              
              {/* 🎨 OVERLAY GRADIENT AU SURVOL */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              {/* 
                absolute inset-0 : couvre tout le parent
                opacity-0 : invisible par défaut
                group-hover:opacity-10 : visible au survol du parent
              */}
              
              {/* 📝 CONTENU DU PROJET */}
              <div className="relative z-10">
                {/* z-10 : au-dessus de l'overlay */}
                
                {/* Badge du type de projet */}
                <div className="mb-4">
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold border border-blue-500/30">
                    {project.type}
                  </span>
                  <span className="ml-2 text-slate-500 text-sm">
                    {project.date}
                  </span>
                </div>
                
                {/* Titre du projet */}
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>
                
                {/* Description */}
                <p className="text-slate-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                {/* 🏷️ TECHNOLOGIES UTILISÉES */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 bg-slate-700/50 rounded-full text-xs font-mono text-slate-300 border border-slate-600/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* 🔗 BOUTON VOIR LE PROJET */}
                <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors duration-300 font-semibold group/btn">
                  {/* group/btn : groupe nommé pour cibler l'icône */}
                  Voir le projet
                  <ExternalLink 
                    size={18} 
                    className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" 
                  />
                  {/* L'icône se déplace en diagonal au survol */}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* 📊 STATISTIQUES */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-400 mb-2">5+</div>
            <div className="text-slate-400">Projets réalisés</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">10+</div>
            <div className="text-slate-400">Technologies</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-bold text-pink-400 mb-2">1</div>
            <div className="text-slate-400">Diplôme</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">3</div>
            <div className="text-slate-400">Langues</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;

/* 
🎓 CONCEPTS APPRIS :
1. Nested groups : group et group/btn pour cibler différents niveaux
2. absolute inset-0 : overlay qui couvre tout
3. z-index : z-10 pour gérer la superposition
4. translate-x et translate-y : déplacer un élément
5. Badges avec rounded-full : étiquettes arrondies
6. Grid responsive : grid-cols-2 md:grid-cols-4
*/