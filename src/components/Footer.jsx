const Footer = () => {
  return (
    <footer className="bg-[#0f1f17] text-white px-6 py-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-white/80 text-center sm:text-left">
          Developed & maintained by{" "}
          <strong className="text-[#E8CF4D]">Dayanidhi N</strong>
          <strong className="text-[#4CB056]">
            © 2025. All rights reserved.
          </strong>
        </p>

        <p className="text-sm text-white/60 text-center sm:text-right">
          Data provided by{" "}
          <strong className="text-[#E8CF4D]">MealDB API</strong>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
