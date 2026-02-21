// 📦 IMPORTATIONS
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

// 🎨 COMPOSANT CONTACT
function Contact() {
  
  // 📊 STATE POUR LE FORMULAIRE
  // On crée un objet avec tous les champs du formulaire
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  // 🎯 FONCTION POUR GÉRER LES CHANGEMENTS DANS LES INPUTS
  const handleChange = (e) => {
    /* 
      e : événement déclenché quand on tape dans un input
      e.target : l'input qui a changé
      e.target.name : le nom de l'input (ex: "name", "email")
      e.target.value : ce qu'on a tapé
    */
    
    setFormData({
      ...formData,  // Garde les autres valeurs
      [e.target.name]: e.target.value  // Met à jour uniquement le champ modifié
    });
    
    /* EXEMPLE :
       Si on tape "Arame" dans le champ name :
       {
         name: 'Arame',  ← mis à jour
         email: '',      ← inchangé
         message: ''     ← inchangé
       }
    */
  };
  
  // 🎯 FONCTION POUR ENVOYER LE FORMULAIRE
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    
    console.log('Formulaire envoyé:', formData);
    // Ici vous pourriez envoyer les données à un serveur
    
    alert('Message envoyé ! (simulation)');
    
    // Réinitialiser le formulaire
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };
  
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-b from-slate-900 to-slate-950 text-white">
      
      <div className="max-w-6xl w-full">
        
        {/* 🏷️ TITRE */}
        <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Contactez-moi
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* 📝 COLONNE GAUCHE : INFORMATIONS */}
          <div className="space-y-8">
            
            <p className="text-xl text-slate-300 leading-relaxed">
              Vous avez un projet en tête ? Une question ? N'hésitez pas à me contacter. 
              Je serais ravie de discuter avec vous !
            </p>
            
            {/* 📞 INFORMATIONS DE CONTACT */}
            <div className="space-y-6">
              
              {/* Email */}
              <div className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <Mail className="text-blue-400" size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-500">Email</div>
                  <a 
                    href="mailto:cissearame595@gmail.com" 
                    className="text-slate-200 hover:text-blue-400 transition-colors"
                  >
                    cissearame595@gmail.com
                  </a>
                </div>
              </div>
              
              {/* Téléphone */}
              <div className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
                <div className="p-3 bg-purple-500/20 rounded-lg">
                  <Phone className="text-purple-400" size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-500">Téléphone</div>
                  <a 
                    href="tel:+221773787976" 
                    className="text-slate-200 hover:text-purple-400 transition-colors"
                  >
                    +221 77 378 79 76
                  </a>
                </div>
              </div>
              
              {/* Localisation */}
              <div className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
                <div className="p-3 bg-pink-500/20 rounded-lg">
                  <MapPin className="text-pink-400" size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-500">Localisation</div>
                  <div className="text-slate-200">
                    Dakar, Cité Alioune SOW, Sénégal
                  </div>
                </div>
              </div>
            </div>
            
            {/* 🌍 DISPONIBILITÉ */}
            <div className="p-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg border border-blue-500/20">
              <h3 className="text-lg font-bold mb-2 text-blue-400">
                💼 Disponibilité
              </h3>
              <p className="text-slate-300">
                Ouverte aux opportunités de CDI, CDD ou missions freelance
              </p>
            </div>
          </div>
          
          {/* 📋 COLONNE DROITE : FORMULAIRE */}
          <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
            
            <h3 className="text-2xl font-bold mb-6 text-white">
              Envoyez-moi un message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* onSubmit : fonction appelée quand on soumet le formulaire */}
              
              {/* 📝 CHAMP NOM */}
              <div>
                <label className="block text-slate-300 mb-2 font-semibold">
                  Nom complet
                </label>
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  /* 
                    value={formData.name} : contrôlé par React
                    onChange={handleChange} : met à jour l'état
                    required : champ obligatoire
                  */
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 text-white"
                  placeholder="Votre nom"
                />
              </div>
              
              {/* 📧 CHAMP EMAIL */}
              <div>
                <label className="block text-slate-300 mb-2 font-semibold">
                  Email
                </label>
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 text-white"
                  placeholder="votre@email.com"
                />
              </div>
              
              {/* 💬 CHAMP MESSAGE */}
              <div>
                <label className="block text-slate-300 mb-2 font-semibold">
                  Message
                </label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-none text-white"
                  placeholder="Parlez-moi de votre projet..."
                />
                {/* resize-none : empêche de redimensionner */}
              </div>
              
              {/* 📤 BOUTON ENVOYER */}
              <button 
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105 font-semibold text-lg flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

/* 
🎓 NOUVEAUX CONCEPTS TRÈS IMPORTANTS :
1. useState avec objet : gérer plusieurs champs en un seul state
2. Controlled components : inputs contrôlés par React (value + onChange)
3. handleChange : fonction pour mettre à jour le state
4. Spread operator (...formData) : copier un objet
5. e.preventDefault() : empêcher le comportement par défaut
6. [e.target.name] : propriété dynamique (computed property)
7. Validation HTML5 : required, type="email"
8. Form submission : onSubmit sur le <form>

C'EST CRUCIAL POUR REACT : comprendre les "controlled components" !
*/