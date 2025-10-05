import { Heart } from "lucide-react";

const FooterAboutCard = () => {
  return (
    <div className="space-y-4">
      {/* Card Container */}
      <div className="flex items-center gap-3">
        <div className="bg-teal-500 text-white p-2 rounded-full">
          <Heart />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">Gunef ŞAHİN</h3>
          <p className="text-base font-base text-teal-400">Veteriner Kliniği</p>
        </div>
      </div>
      {/* Text */}
      <p className="text-slate-300">
        Köpek sağlığında uzmanlaşmış veteriner kliniği. Sevimli dostlarınızın
        sağlığı bizim önceliğimiz
      </p>
    </div>
  );
};

export default FooterAboutCard;
