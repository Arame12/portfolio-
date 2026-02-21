// 📦 IMPORTATIONS
// React : la bibliothèque de base
import React, { useState } from 'react';
// useState : un "hook" pour gérer les données qui changent

// Icônes de lucide-react
import { Menu, X } from 'lucide-react';

// 🎨 COMPOSANT NAVIGATION
// Un composant est comme une fonction qui retourne du HTML
function Navigation() {
  
  // 📊 STATE (données qui changent)
  // isMenuOpen : variable qui dit si le menu mobile est ouvert (true) ou fermé (false)
  // setIsMenuOpen : fonction pour changer isMenuOpen
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // 📝 EXPLICATION :
  // Au début, le menu est fermé (false)
  // Quand on clique sur l'icône, on change à true (ouvert)
  
  // 🎯 FONCTION POUR SCROLLER VERS UNE SECTION
  const scrollToSection = (sectionId) => {
    // Trouve l'élément avec l'ID donné
    const element = document.getElementById(sectionId);
    
    if (element) {
      // Scroll fluide vers l'élément
      element.scrollIntoView({ 
        behavior: 'smooth',  // Animation fluide
        block: 'start'       // Aligne en haut de la fenêtre
      });
      setIsMenuOpen(false); // Ferme le menu mobile après le clic
    }
  };
  
  // Liste des liens du menu avec leurs IDs
  const menuItems = [
    { name: 'Accueil', id: 'home' },
    { name: 'À propos', id: 'about' },
    { name: 'Compétences', id: 'skills' },
    { name: 'Projets', id: 'projects' },
    { name: 'Contact', id: 'contact' }
  ];
  
  // 🎯 RENDU (ce qui s'affiche à l'écran)
  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800/50">
      {/* 
        fixed : reste en haut même quand on scroll
        w-full : prend toute la largeur
        z-50 : au-dessus des autres éléments
        bg-slate-950/80 : fond gris foncé avec 80% d'opacité
        backdrop-blur-lg : effet de flou derrière
      */}
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* max-w-7xl : largeur maximale
            mx-auto : centrer horizontalement
            flex : disposition en ligne
            justify-between : espace entre les éléments */}
        
        {/* LOGO */}
        <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          {"<Arame />"}
        </div>
        {/* Gradient de texte : du bleu au violet */}
        
        {/* MENU DESKTOP (caché sur mobile) */}
        <div className="hidden md:flex gap-8">
          {/* hidden : caché par défaut
              md:flex : visible à partir de 768px (tablette) */}
          
          {menuItems.map((item) => (
            // .map() : boucle pour créer un bouton pour chaque item
            <button
              key={item.id} // key unique pour React
              onClick={() => scrollToSection(item.id)} // Clique → scroll vers la section
              className="relative group text-slate-300 hover:text-white transition-colors duration-300"
            >
              {item.name}
              {/* Ligne qui apparaît au survol */}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>
        
        {/* BOUTON MENU MOBILE (visible seulement sur mobile) */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          // onClick : quand on clique, inverse l'état (true devient false, false devient true)
        >
          {/* Affiche X si ouvert, Menu si fermé */}
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      
      {/* MENU MOBILE DÉROULANT */}
      {isMenuOpen && (
        // Si isMenuOpen est true, affiche ce menu
        <div className="md:hidden bg-slate-950/95 backdrop-blur-lg border-t border-slate-800/50">
          <div className="flex flex-col gap-4 p-6">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)} // Clique → scroll et ferme le menu
                className="text-left text-slate-300 hover:text-white transition-colors py-2"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

// 📤 EXPORT : permet d'utiliser ce composant ailleurs
export default Navigation;

/* 
🎓 RÉSUMÉ DES CONCEPTS :
1. useState : pour gérer les données qui changent (menu ouvert/fermé)
2. map() : pour créer plusieurs éléments similaires
3. Conditional rendering (&&) : afficher quelque chose seulement si une condition est vraie
4. Classes Tailwind : pour le style (flex, hidden, md:flex, etc.)
5. onClick : pour gérer les clics
*/