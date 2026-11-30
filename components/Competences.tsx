import { PenTool, Cpu, Heart, Camera } from 'lucide-react';

export default function Skills() {
  const skillsData = [
    { 
      title: "ADOBE", 
      icon: <PenTool size={23} />, 
      items: ["Photoshop", "Illustrator", "Lightroom", "Première pro", "After effects"] 
    },
    { 
      title: "LOGICIELS", 
      icon: <Cpu size={23} />, 
      items: ["Notion", "Final cut", "Cinema 4D", "Davinci Resolve" ,"Les IA génératives"] 
    },
    { 
      title: "QUALITÉS", 
      icon: <Heart size={23} />, 
      items: ["Créatif", "Passionné", "Adaptabilité", "Esprit critique", "Travail équipe", "Gestion temps", "Attention détails"] 
    },
    { 
      title: "DRONE", 
      icon: <Camera size={23} />, 
      description: "En possession de ma licence pratique, je prépare la théorie pour proposer des services de télépilote." 
    }
  ];

  return (
    <div id="competences" className="w-full min-h-full flex flex-col items-center justify-center pt-[var(--mobile-top)] pb-[calc(var(--mobile-nav-h)+0.75rem)] px-4 md:p-[4vw]">
  <h1 className="text-xl md:text-[2.5vw] font-black uppercase text-center mb-5 md:mb-[4vw]">
    Mes compétences et qualités
  </h1>

  {/* 2 colonnes dès le mobile : tout tient sur un écran sans texte minuscule */}
  <div className="grid grid-cols-2 gap-3 md:gap-[1vw] w-full max-w-[1000px]">
    {skillsData.map((skill, index) => (
      <div key={index} className="bg-[#3E26FF] p-3 md:p-[1.5vw] rounded-xl flex flex-col items-center text-center text-white shadow-lg">
        <div className="mb-1.5 md:mb-[0.5vw] [&>svg]:w-5 [&>svg]:h-5 md:[&>svg]:w-[23px] md:[&>svg]:h-[23px]">{skill.icon}</div>
        <h2 className="text-sm md:text-[1.2vw] font-bold tracking-wide mb-2 md:mb-[0.8vw]">{skill.title}</h2>

        {skill.items ? (
          <ul className="space-y-1 md:space-y-[0.3vw]">
            {skill.items.map((item, i) => (
              <li key={i} className="text-[13px] md:text-[0.85vw] font-semibold md:font-bold opacity-90 leading-tight">
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex-grow flex flex-col justify-center">
            <p className="text-[13px] md:text-[0.85vw] font-semibold md:font-bold leading-snug md:leading-tight">
              {skill.description}
            </p>
          </div>
        )}
      </div>
    ))}
  </div>
</div>
  );
}