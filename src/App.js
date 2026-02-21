// 📦 IMPORTATIONS
import React from 'react';

// Importer tous nos composants
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

// Importer le CSS avec Tailwind
import './index.css';

// 🎨 COMPOSANT PRINCIPAL APP
function App() {
  
  /* 
    Ce composant assemble tous les autres composants.
    C'est comme un conteneur principal qui affiche tout le portfolio.
  */
  
  return (
    <div className="App">
      {/* Le <div> principal qui contient tout */}
      
      {/* 🧭 NAVIGATION (fixe en haut) */}
      <Navigation />
      
      {/* 📄 TOUTES LES SECTIONS AVEC IDS pour le scroll */}
      <main>
        {/* <main> : élément HTML5 pour le contenu principal */}
        
        <div id="home"><Hero /></div>         {/* Section 1 : Présentation */}
        <div id="about"><About /></div>       {/* Section 2 : À propos */}
        <div id="skills"><Skills /></div>     {/* Section 3 : Compétences */}
        <div id="projects"><Projects /></div> {/* Section 4 : Projets */}
        <div id="contact"><Contact /></div>   {/* Section 5 : Contact */}
      </main>
      
      {/* 🦶 FOOTER */}
      <footer className="border-t border-slate-800/50 py-8 text-center text-slate-500 bg-slate-950">
        <p>© 2026 Arame CISSE - Portfolio. Développé avec React & Tailwind CSS ❤️</p>
      </footer>
    </div>
  );
}

// 📤 EXPORT
export default App;

/* 
🎓 CONCEPTS :
1. Composition : assembler plusieurs composants
2. Import/Export : réutiliser du code
3. JSX : mélange HTML et JavaScript
4. Structure d'une app React : App → Composants → Éléments

STRUCTURE FINALE DU PROJET :
src/
  ├── components/
  │   ├── Navigation.jsx
  │   ├── Hero.jsx
  │   ├── About.jsx
  │   ├── Skills.jsx
  │   ├── Projects.jsx
  │   └── Contact.jsx
  ├── App.js (ce fichier)
  ├── index.css
  └── index.js
*/