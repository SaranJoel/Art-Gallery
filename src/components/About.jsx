const About = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-medium text-white mb-6 tracking-wide">
              About Our Gallery
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed text-slate-200 font-light">
              Discover the story behind our passion for digital art and the vision that drives our curated collection.
            </p>
          </div>
        </div>
      </section>

      {/* Dealer Background */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-medium text-slate-900 mb-8 tracking-wide">
                Our Story
              </h2>
              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  Founded in 2018 by art enthusiast and technology visionary <strong>Sarah Chen</strong>, 
                  our gallery emerged from a simple yet profound belief: digital art deserves the same 
                  recognition and appreciation as traditional mediums.
                </p>
                <p>
                  With over 15 years of experience in the art world, Sarah began her journey as a 
                  curator at the Metropolitan Museum of Art, specializing in contemporary digital 
                  installations. Her passion for bridging the gap between technology and artistic 
                  expression led her to establish this unique space.
                </p>
                <p>
                  Today, we represent over 50 emerging and established digital artists from around 
                  the globe, showcasing works that push the boundaries of creativity and innovation.
                </p>
              </div>
            </div>
            <div className="bg-slate-200 rounded-lg p-8">
              <div className="text-center">
                <div className="w-32 h-32 bg-slate-300 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-slate-600 text-4xl font-light">SC</span>
                </div>
                <h3 className="text-xl font-medium text-slate-900 mb-2">Sarah Chen</h3>
                <p className="text-slate-600 mb-4">Founder & Chief Curator</p>
                <p className="text-sm text-slate-500 leading-relaxed">
                  "Art is not just about what you see, but about what you feel. 
                  Digital art opens infinite possibilities for emotional expression."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-medium text-slate-900 mb-4 tracking-wide">
              Our Philosophy
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
              We believe in the transformative power of digital art to connect, inspire, and challenge our perceptions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-900 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-medium text-slate-900 mb-4">Accessibility</h3>
              <p className="text-slate-600 leading-relaxed">
                We make exceptional digital art accessible to collectors and enthusiasts worldwide, 
                breaking down geographical and economic barriers.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-900 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🌟</span>
              </div>
              <h3 className="text-xl font-medium text-slate-900 mb-4">Innovation</h3>
              <p className="text-slate-600 leading-relaxed">
                We champion artists who push creative boundaries, embracing new technologies 
                and techniques that redefine what art can be.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-900 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-medium text-slate-900 mb-4">Community</h3>
              <p className="text-slate-600 leading-relaxed">
                We foster a vibrant community of artists, collectors, and art lovers, 
                creating meaningful connections through shared passion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inspiration */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-medium text-slate-900 mb-4 tracking-wide">
              What Inspires Us
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Our inspiration comes from the intersection of technology, creativity, and human emotion.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm">1</span>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-900 mb-2">The Digital Revolution</h3>
                  <p className="text-slate-600 leading-relaxed">
                    We're inspired by how digital tools democratize art creation, allowing artists 
                    to express themselves in ways never before possible.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm">2</span>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-900 mb-2">Global Perspectives</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Our diverse collection reflects the global nature of digital art, 
                    showcasing perspectives from artists across different cultures and backgrounds.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm">3</span>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-900 mb-2">Future Possibilities</h3>
                  <p className="text-slate-600 leading-relaxed">
                    We're excited about emerging technologies like AI, VR, and blockchain 
                    that are opening new frontiers for artistic expression.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-100 rounded-lg p-8">
              <h3 className="text-xl font-medium text-slate-900 mb-6">Our Mission</h3>
              <blockquote className="text-slate-600 italic leading-relaxed text-lg">
                "To create a world where digital art is celebrated, understood, and cherished 
                as a legitimate and powerful form of artistic expression that speaks to our 
                contemporary experience."
              </blockquote>
              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-500">
                  Since 2018, we've helped over 200 artists reach new audiences and 
                  facilitated the sale of more than 1,500 digital artworks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-medium text-slate-900 mb-4 tracking-wide">
              Our Team
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Meet the passionate individuals who make our gallery a vibrant space for digital art.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-24 h-24 bg-slate-300 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-slate-600 text-2xl font-light">MC</span>
              </div>
              <h3 className="text-lg font-medium text-slate-900 mb-2">Marcus Chen</h3>
              <p className="text-slate-600 mb-2">Gallery Director</p>
              <p className="text-sm text-slate-500">
                Former MoMA curator specializing in digital installations and new media art.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-slate-300 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-slate-600 text-2xl font-light">AR</span>
              </div>
              <h3 className="text-lg font-medium text-slate-900 mb-2">Aria Rodriguez</h3>
              <p className="text-slate-600 mb-2">Artist Relations</p>
              <p className="text-sm text-slate-500">
                Digital artist and community builder with 10+ years in the NFT space.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-slate-300 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-slate-600 text-2xl font-light">DK</span>
              </div>
              <h3 className="text-lg font-medium text-slate-900 mb-2">David Kim</h3>
              <p className="text-slate-600 mb-2">Technical Curator</p>
              <p className="text-sm text-slate-500">
                Tech entrepreneur and art collector passionate about blockchain and digital ownership.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
