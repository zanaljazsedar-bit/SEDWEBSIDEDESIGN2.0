function CTA() {
  return (
    <section className="py-32 border-t border-gray-800 relative overflow-hidden bg-[#1a1a1a]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />

      <div className="relative max-w-[1000px] mx-auto px-8 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Pripravljeni za Novo Spletno Stran?
        </h2>

        <p className="text-xl text-white/70 font-light mb-12">
          Zgradimo nekaj močnega skupaj.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a href="/services.html" className="hero-cta-primary px-10 py-5 border-2 border-[#60A5FA] bg-transparent text-[#60A5FA] font-medium tracking-wide hover:bg-[#60A5FA] hover:text-black transition-all duration-300 w-full sm:w-auto text-center">
            Naše Storitve
          </a>

          <a href="/contact.html" className="hero-cta-secondary px-10 py-5 border border-gray-700 bg-transparent text-gray-300 font-light tracking-wide hover:border-[#60A5FA] hover:text-[#60A5FA] transition-all duration-300 w-full sm:w-auto text-center">
            Kontaktirajte Nas
          </a>
        </div>
      </div>
    </section>
  );
}

export default CTA;
