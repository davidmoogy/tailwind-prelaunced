function HeroSection() {
  return (
    <section className="mt-12 flex flex-col items-center justify-between gap-10 md:mt-20 lg:flex-row">
      <div className="max-w-[445px] text-center lg:text-left">
        <h1 className="text-[40px] font-extrabold uppercase leading-[0.95] text-[#162542] md:text-[56px]">
          Typemaster Keyboard
        </h1>

        <p className="mt-6 text-base leading-7 text-[#7b8bad] md:text-lg">
          Improve your productivity and gaming without breaking the bank. Upgrade to a
          high quality mechanical typing experience.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row md:gap-7 lg:justify-start">
          <button className="h-14 rounded-lg bg-[#f16718] px-8 text-base font-bold uppercase text-white">
            Pre-order now
          </button>
          <span className="text-base font-bold uppercase text-[#7b8bad]">Release on 5/27</span>
        </div>
      </div>

      <div className="relative flex w-full justify-center lg:justify-end">
        <img
          src="/round.png"
          alt="Mechanical keyboard"
          className="relative z-10 h-[300px] w-[90%] rounded-[20px] object-cover md:h-[400px] md:w-[540px] lg:h-[480px]"
        />
        <div className="absolute -right-20 top-0 hidden h-[240px] w-[220px] rounded-[20px] bg-[#e8eff2] md:block" />
      </div>
    </section>
  )
}

export default HeroSection
