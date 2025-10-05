const HeroTextContainer = () => {
  return (
    <div>
      <h1 className="text-4xl md:text-5xl font-bold mb-6">
        Köpekleriniz Sağlığı
        <span className="block text-teal-600">Bizim Önceliğimiz</span>
      </h1>
      <p className="text-slate-600 mb-8 text-xl leading-relaxed">
        Ankara'da köpek sağlığında uzmanlaşmı veteriner kliniği. Sevimli
        dostlarınızın sağlık ihtiyaçları için profosyenel ve güvenilir hizmet.
      </p>
      <div className="flex flex-col ms:flex-row gap-4">
        <a
          className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold
        text-center hover:bg-teal-700 transition"
          href="/iletisim"
        >
          Randevu Al
        </a>
        <a
          className="bg-white-600 text-teal-600 border-2 border-teal-600 px-8 py-3 rounded-lg font-semibold
        text-center hover:bg-teal-100 transition"
          href="tel:+905321234567"
        >
          Hemen Ara
        </a>
      </div>
    </div>
  );
};

export default HeroTextContainer;
