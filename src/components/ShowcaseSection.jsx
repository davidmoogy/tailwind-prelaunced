function ShowcaseSection() {
  return (
    <section className="relative mt-16 flex flex-col items-center justify-between gap-10 lg:flex-row">
      <div className="absolute -left-28 top-1/2 hidden h-[240px] w-[220px] -translate-y-1/2 rounded-[20px] bg-[#e8eff2] lg:block" />

      <div className="relative z-10 flex flex-col items-center gap-7 sm:flex-row">
        <img
          src="/1.png"
          alt="Keyboard close-up"
          className="h-[300px] w-full rounded-[20px] object-cover md:h-[400px] sm:w-[255px] lg:h-[480px]"
        />
        <img
          src="/2.png"
          alt="Keyboard on desk"
          className="h-[300px] w-full rounded-[20px] object-cover md:h-[400px] sm:w-[445px] lg:h-[480px]"
        />
      </div>

      <div className="max-w-[255px] text-center lg:text-left">
        <h2 className="text-[28px] font-extrabold uppercase leading-[1.05] text-[#162542] md:text-[32px]">
          Mechanical Wireless Keyboard
        </h2>
        <p className="mt-6 text-base leading-7 text-[#7b8bad]">
          The Typemaster keyboard boasts top-notch build and practical design. It offers
          a wide variety of switches and keycaps, along with reliable wireless
          connectivity.
        </p>
      </div>
    </section>
  )
}

export default ShowcaseSection
