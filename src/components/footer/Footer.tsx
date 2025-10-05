import FooterAboutCard from "./FooterAboutCard";
import FooterContactCard from "./FooterContactCard";
import FooterSocialCard from "./FooterSocialCard";

const Footer = () => {
  return (
    <footer className="bg-slate-700 text-white space-y-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div
          className="grid grid-col-1 md:grid-col-3 gap-8 
        place-items-start md:place-items-center"
        >
          <FooterAboutCard />
          <FooterContactCard />
          <FooterSocialCard />
        </div>
      </div>
      <div className="border-t border-slate-800 p-8">
        <p className="text-slate-400">
          {" "}
          @ 2025 Gunef ŞAHİN Veteriner Kliniği. Tüm Hakları Saklıdır.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
