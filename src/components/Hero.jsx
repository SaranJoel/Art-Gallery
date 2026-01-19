const Hero = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-32">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-medium text-white mb-8 tracking-wide">
            Digital Art Gallery
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed text-slate-200 font-light">
            Discover extraordinary digital masterpieces from contemporary artists around the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="#gallery" 
              className="bg-white text-slate-900 px-8 py-4 text-sm font-light tracking-wide hover:bg-slate-100 transition-colors duration-200"
            >
              Explore Gallery
            </a>
            <a 
              href="#about" 
              className="border-2 border-white text-white px-8 py-4 text-sm font-light tracking-wide hover:bg-white hover:text-slate-900 transition-colors duration-200"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 border border-white/20 rounded-full"></div>
      <div className="absolute top-1/2 left-1/4 w-12 h-12 border border-white/20 rounded-full"></div>
    </section>
  )
}

export default Hero
