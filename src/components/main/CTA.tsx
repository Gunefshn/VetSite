import { Phone } from "lucide-react";

const CTA = () => {
  return (
    <section className="bg-teal-600 py-16">
      <div className="space-y-6 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white">
          Köpeğinizin Sağlığı İçin Hemen İletişime Geçin
        </h2>
        <p className="text-xl font-base text-teal-100">
          Deneyimli veteriner hekimlerimizden randevu alın
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#"
            className="flex items-center bg-white text-teal-600
            px-8 py-3 rounded-lg font-semibold justify-center gap-4
            hover:bg-teal-50 transition duration-300"
          >
            <Phone />
            <span>+90 531 123 45 67</span>
          </a>
          <a
            href="/iletisim"
            className="flex items-center bg-teal-700 text-white
            px-8 py-3 rounded-lg font-semibold justify-center gap-4
            hover:bg-teal-900 transition duration-300"
          >
            İletişim Bilgileri
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
