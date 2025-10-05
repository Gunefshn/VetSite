import { Instagram, Github, Linkedin } from "lucide-react";

const FooterSocialCard = () => {
  const socialItems = [
    {
      icon: Instagram,
      text: "@Gunefshn", // Tırnak eklendi
    },
    {
      icon: Github,
      text: "@Gunefshn", // Tırnak eklendi
    },
    {
      icon: Linkedin,
      text: "@Gunefsahin", // Tırnak eklendi
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Sosyal Medya</h3>
      <div className="space-y-3">
        {socialItems.map((social, index) => {
          const Icon = social.icon;
          return (
            <div key={index} className="flex items-start gap-3">
              <Icon className="w-5 h-5 text-slate-300" />
              <span className="text-slate-400">{social.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FooterSocialCard;
