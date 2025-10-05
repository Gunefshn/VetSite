import { Heart } from "lucide-react";

const HeroImageContainer = () => {
  return (
    <div className="relative">
      <img
        src="https://kopekturleri.org/wp-content/uploads/2019/09/Maltese-Lifespan-long-1024x555.jpg"
        alt="Maltese"
        className="rounden-2xl shadow-2xl"
      />
      <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl">
        <div className="flex items-center gap-4">
          <Heart className="text-teal-500" />
          <div>
            <p className="font-semibold text-gray-900">Uzman Bakım</p>
            <p className="text-sm text-gray-600">7+ Yıl Deneyim</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroImageContainer;
