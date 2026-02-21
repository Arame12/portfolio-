// 📦 IMPORTATIONS
import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

// 🎨 COMPOSANT HERO (Section d'accueil)
function Hero() {
  
  // 🎯 FONCTION POUR SCROLLER VERS UNE SECTION
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* 
        min-h-screen : hauteur minimale = hauteur de l'écran
        flex : disposition flexible
        items-center : centrer verticalement
        justify-center : centrer horizontalement
        bg-gradient-to-br : dégradé de haut-gauche à bas-droite
      */}
      
      <div className="max-w-5xl w-full">
        {/* Conteneur avec largeur maximale */}
        
        {/* 👋 SALUTATION */}
        <div className="space-y-6">
          {/* space-y-6 : espace vertical de 1.5rem entre les enfants */}
          
          <div className="text-blue-400 text-lg mb-4 font-mono">
            {/* font-mono : police monospace (comme du code) */}
            Bonjour, je suis
          </div>
          
          {/* 📛 VOTRE NOM */}
          <h1 className="text-6xl md:text-8xl font-bold">
            {/* text-6xl : très grande taille sur mobile
                md:text-8xl : encore plus grande sur tablette+ */}
            Arame CISSE
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              {/* Texte avec gradient de couleurs */}
              Développeuse Full Stack
            </span>
          </h1>
          
          {/* 📝 DESCRIPTION */}
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl">
            Jeune diplômée en Génie Logiciel. Je conçois et réalise des applications 
            modernes et performantes avec Laravel, Angular et React.
          </p>
          
          {/* 🔘 BOUTONS D'ACTION */}
          <div className="flex gap-4 pt-6">
            {/* gap-4 : espace de 1rem entre les boutons */}
            
            <button 
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105 font-semibold">
              {/* 
                px-8 : padding horizontal
                py-4 : padding vertical
                rounded-lg : coins arrondis
                hover:shadow-lg : ombre au survol
                transition-all : animation fluide
                hover:scale-105 : grossit de 5% au survol
              */}
              Voir mes projets
            </button>
            
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border border-slate-700 rounded-lg hover:border-blue-500 transition-all duration-300 hover:bg-slate-800/50">
              Me contacter
            </button>
          </div>
          
          {/* 🔗 LIENS SOCIAUX */}
          <div className="flex gap-4 pt-8">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all duration-300 hover:scale-110 border border-slate-700 hover:border-blue-500"
            >
              <Github size={24} />
            </a>
            
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all duration-300 hover:scale-110 border border-slate-700 hover:border-blue-500"
            >
              <Linkedin size={24} />
            </a>
            
            <a 
              href="mailto:cissearame595@gmail.com"
              className="p-3 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all duration-300 hover:scale-110 border border-slate-700 hover:border-blue-500"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

/* 
🎓 NOUVEAUX CONCEPTS APPRIS :
1. Section avec min-h-screen : prend toute la hauteur de l'écran
2. Gradients : bg-gradient-to-r (gauche à droite), bg-gradient-to-br (diagonal)
3. Responsive : text-6xl sur mobile, md:text-8xl sur tablette+
4. Hover effects : hover:scale-105, hover:shadow-lg
5. Transitions : transition-all duration-300 pour des animations fluides
6. Target blank : ouvre les liens dans un nouvel onglet
*/