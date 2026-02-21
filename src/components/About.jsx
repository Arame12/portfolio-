// 📦 IMPORTATIONS
import React from 'react';
import { Code } from 'lucide-react';

// 🎨 COMPOSANT À PROPOS
function About() {
  
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-slate-950 text-white">
      
      <div className="max-w-6xl w-full">
        
        {/* 🏷️ TITRE DE LA SECTION */}
        <h2 className="text-5xl md:text-6xl font-bold mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          À propos de moi
        </h2>
        
        {/* 📋 CONTENU EN 2 COLONNES */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* 
            grid : disposition en grille
            md:grid-cols-2 : 2 colonnes sur tablette+, 1 colonne sur mobile
            gap-12 : espace entre les colonnes
            items-center : aligner verticalement au centre
          */}
          
          {/* 📝 COLONNE GAUCHE : TEXTE */}
          <div className="space-y-6">
            
            <p className="text-xl text-slate-300 leading-relaxed">
              {/* leading-relaxed : hauteur de ligne confortable pour la lecture */}
              Diplômée de l'ESTM en <strong>Génie Logiciel et Administration Réseaux</strong>, 
              je suis passionnée par le développement d'applications web modernes.
            </p>
            
            <p className="text-lg text-slate-400 leading-relaxed">
              Mon parcours m'a permis de maîtriser des technologies comme <strong>Laravel</strong>, 
              <strong> Angular</strong>, <strong>React</strong>, ainsi que la supervision 
              système avec <strong>Zabbix</strong> et <strong>Docker</strong>.
            </p>
            
            <p className="text-lg text-slate-400 leading-relaxed">
              J'ai réalisé plusieurs projets dont une plateforme de gestion de parkings 
              et un système de supervision complète. J'allie créativité, rigueur et 
              sens du détail pour transformer les besoins en solutions digitales efficaces.
            </p>
            
            {/* 📊 INFORMATIONS CLÉS */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {/* 2 colonnes pour les infos */}
              
              <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
                <div className="text-blue-400 font-semibold mb-1">Localisation</div>
                <div className="text-slate-300">Dakar, Sénégal</div>
              </div>
              
              <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
                <div className="text-blue-400 font-semibold mb-1">Formation</div>
                <div className="text-slate-300">Licence ESTM</div>
              </div>
              
              <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
                <div className="text-blue-400 font-semibold mb-1">Email</div>
                <div className="text-slate-300 text-sm">cissearame595@gmail.com</div>
              </div>
              
              <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
                <div className="text-blue-400 font-semibold mb-1">Langues</div>
                <div className="text-slate-300">FR, EN, Wolof</div>
              </div>
            </div>
          </div>
          
          {/* 🎨 COLONNE DROITE : ILLUSTRATION */}
          <div className="relative">
            {/* relative : pour positionner les éléments enfants en absolu */}
            
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-slate-700/50 p-8 flex items-center justify-center">
              {/* 
                aspect-square : hauteur = largeur (carré)
                backdrop-blur-sm : effet de flou
              */}
              <Code size={200} className="text-blue-400/30" />
            </div>
            
            {/* 💫 EFFETS DÉCORATIFS (cercles flous animés) */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full blur-3xl opacity-30 animate-pulse" />
            {/* 
              absolute : position absolue par rapport au parent
              blur-3xl : très flouté
              animate-pulse : animation de pulsation
            */}
            
            <div 
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-3xl opacity-30 animate-pulse" 
              style={{ animationDelay: '1s' }}
              // animationDelay : commence l'animation après 1 seconde
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

/* 
🎓 NOUVEAUX CONCEPTS :
1. Grid layout : grid, grid-cols-2 pour créer des colonnes
2. aspect-square : maintenir un ratio carré
3. backdrop-blur : effet de flou du fond
4. animate-pulse : animation intégrée de Tailwind
5. Position absolute : pour les éléments décoratifs
6. Style inline : pour l'animationDelay
7. Opacity : /30 = 30% d'opacité
*/