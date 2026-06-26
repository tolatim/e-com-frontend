function HeroSection() {
    return (
        <section className="relative h-screen">
            <img
                src="src/assets/images/eren-yeager-3840x2160-22836.jpg"
                alt="Hero"
                className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/50" />

            <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center">
                <div>
                    <h1 className="text-6xl font-bold text-white">
                        The Art of Refined Living
                    </h1>

                    <p className="mt-4 text-gray-200">
                        Experience premium design and sophistication.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <button
                            className="
      px-8 py-4
      bg-emerald-600
      text-white
      font-semibold
      rounded-xl
      shadow-lg
      hover:bg-emerald-700
      hover:scale-105
      active:scale-95
      transition-all duration-300
    "
                        >
                            Shop Now →
                        </button>

                        <button
                            className="
      px-8 py-4
      border border-white/20
      text-white
      rounded-xl
      bg-white/5
      backdrop-blur-md
      hover:bg-white
      hover:text-black
      hover:border-white
      transition-all duration-300
    "
                        >
                            View Lookbook
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;