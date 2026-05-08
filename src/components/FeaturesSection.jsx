const features = [
  {
    icon: "🖥",
    title: "Highly Compatible",
    description:
      "Easy to use and works well with all major computer brands, gaming consoles and mobile devices. Plug & play, no installation or driver needed.",
  },
  {
    icon: "⌁",
    title: "Wireless With Bluetooth",
    description:
      "Powerful 2.4G RF technology allows you to connect the cordless keyboard from up to 30ft away. Simply plug the unifying receiver into your computer.",
  },
  {
    icon: "▥",
    title: "High Capacity Battery",
    description:
      "Equipped with a long-lasting built-in battery, you will never have to spend a dime on replaceable ones. Enjoy 40 hours of usage time between charges.",
  },
  {
    icon: "☀",
    title: "RGB Backlit Modes",
    description:
      "Choose from 4 backlight brightness levels and adjustable breathing speed. Each key glows intensely in the dark and helps you type in low light conditions.",
  },
]

function FeaturesSection() {
  return (
    <section className="mt-20 md:mt-24">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <article key={feature.title}>
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f16718] text-2xl text-white">
              {feature.icon}
            </div>
            <h3 className="mt-10 text-[24px] font-extrabold uppercase leading-[1.02] text-[#162542] md:text-[28px]">
              {feature.title}
            </h3>
            <p className="mt-6 text-base leading-7 text-[#7b8bad]">{feature.description}</p>
          </article>
        ))}
      </div>

      <p className="mt-20 text-center text-sm text-[#7b8bad] md:mt-28">
        <span className="font-bold text-[#162542]">Typemaster 2021</span> | All Rights
        Reserved
      </p>
    </section>
  )
}

export default FeaturesSection
