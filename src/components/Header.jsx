function Header() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#f16718]">
        <span className="text-xs font-bold text-white">TM</span>
      </div>

      <button className="h-12 rounded-lg bg-[#e8eff2] px-5 text-xs font-bold uppercase tracking-wide text-[#162542] md:px-7">
        Pre-order now
      </button>
    </header>
  )
}

export default Header
