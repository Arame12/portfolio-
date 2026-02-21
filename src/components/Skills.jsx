// 📦 IMPORTATIONS
import React from 'react';

// 🎨 COMPOSANT COMPÉTENCES
function Skills() {
  
  // 📊 DONNÉES DES COMPÉTENCES
  // Tableau d'objets avec nom et niveau (en %)
  const skills = [
    { name: "Laravel", level: 90, category: "Backend" },
    { name: "Angular", level: 85, category: "Frontend" },
    { name: "React", level: 80, category: "Frontend" },
    { name: "PHP", level: 90, category: "Langage" },
    { name: "JavaScript / TypeScript", level: 85, category: "Langage" },
    { name: "MySQL", level: 85, category: "Base de données" },
    { name: "Docker", level: 75, category: "DevOps" },
    { name: "Git", level: 80, category: "Outils" },
    { name: "Linux", level: 80, category: "Système" },
    { name: "Zabbix", level: 75, category: "Supervision" }
  ];
  
  // 🏷️ TECHNOLOGIES (badges)
  const technologies = [
    'PHP', 'JavaScript', 'TypeScript', 'C', 'C#', 'SQL',
    'Laravel', 'Angular', 'React', 'Bootstrap',
    'MySQL', 'Docker', 'Git', 'Zabbix',
    'Linux', 'SSH', 'VPN'
  ];
  
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-b from-slate-950 to-slate-900 text-white">
      
      <div className="max-w-6xl w-full">
        
        {/* 🏷️ TITRE */}
        <h2 className="text-5xl md:text-6xl font-bold mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Mes Compétences
        </h2>
        
        {/* 📊 BARRES DE PROGRESSION */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Créer une barre pour chaque compétence */}
          {skills.map((skill, index) => (
            /* 
              .map() : boucle sur chaque élément du tableau
              skill : l'objet actuel
              index : la position (0, 1, 2, ...)
            */
            <div key={skill.name} className="group">
              {/* key : identifiant unique requis par React */}
              
              {/* 📝 NOM ET POURCENTAGE */}
              <div className="flex justify-between mb-3">
                {/* flex : disposition en ligne, justify-between : espace entre */}
                
                <div>
                  <span className="text-lg font-semibold text-slate-200">
                    {skill.name}
                  </span>
                  <span className="text-sm text-slate-500 ml-2">
                    {skill.category}
                  </span>
                </div>
                
                <span className="text-blue-400 font-mono">
                  {/* font-mono : police monospace pour les chiffres */}
                  {skill.level}%
                </span>
              </div>
              
              {/* 📊 BARRE DE PROGRESSION */}
              <div className="h-3 bg-slate-800/50 rounded-full overflow-hidden border border-slate-700/50">
                {/* 
                  h-3 : hauteur de la barre
                  overflow-hidden : cache ce qui dépasse
                */}
                
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                  /* 
                    width dynamique basé sur le niveau
                    ${skill.level}% : template literal JavaScript
                    Exemple : si level = 90, width = "90%"
                  */
                >
                  {/* Effet brillant au survol */}
                  <div className="h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* 🏷️ BADGES DE TECHNOLOGIES */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-slate-300">
            Technologies maîtrisées
          </h3>
          
          <div className="flex flex-wrap gap-4 justify-center">
            {/* 
              flex-wrap : passe à la ligne si nécessaire
              gap-4 : espace entre les badges
            */}
            
            {technologies.map((tech, index) => (
              <div 
                key={tech}
                className="px-6 py-3 bg-slate-800/50 border border-slate-700/50 rounded-full hover:border-blue-500/50 hover:bg-slate-700/50 transition-all duration-300 cursor-default hover:scale-110"
              >
                {/* 
                  rounded-full : coins complètement arrondis (pilule)
                  cursor-default : curseur normal (pas de pointeur)
                  hover:scale-110 : zoom de 10% au survol
                */}
                <span className="font-mono text-sm text-slate-300">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* 💡 CERTIFICATIONS / FORMATIONS */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          
          <div className="bg-slate-800/30 p-6 rounded-lg border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
            <div className="text-3xl mb-3">🎓</div>
            <h4 className="text-lg font-bold text-blue-400 mb-2">
              Licence
            </h4>
            <p className="text-slate-400 text-sm">
              Génie Logiciel et Administration Réseaux - ESTM (2024-2025)
            </p>
          </div>
          
          <div className="bg-slate-800/30 p-6 rounded-lg border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
            <div className="text-3xl mb-3">💼</div>
            <h4 className="text-lg font-bold text-blue-400 mb-2">
              Projets
            </h4>
            <p className="text-slate-400 text-sm">
              Plateforme de gestion de parkings, Supervision système
            </p>
          </div>
          
          <div className="bg-slate-800/30 p-6 rounded-lg border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
            <div className="text-3xl mb-3">🔒</div>
            <h4 className="text-lg font-bold text-blue-400 mb-2">
              Sécurité
            </h4>
            <p className="text-slate-400 text-sm">
              Chiffrement RSA, Configuration SSH/RDP/VPN
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;

/* 
🎓 NOUVEAUX CONCEPTS APPRIS :
1. Array.map() : créer des éléments répétitifs à partir de données
2. Template literals : `${variable}` pour insérer des variables
3. Style inline avec JavaScript : style={{ width: `${skill.level}%` }}
4. flex-wrap : gérer le passage à la ligne automatique
5. rounded-full : créer des badges/pilules
6. Emoji en React : peuvent être utilisés directement
7. group/group-hover : appliquer des styles au survol du parent
*/