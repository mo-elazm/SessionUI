import icon from "../assets/Fill1.svg"
export default function Header() {
  return (
    <header className="w-full py-4 flex justify-between items-center">
        <div className="flex justify-center items-center gap-2">
            <img src={icon} className="w-8" alt="" />
            <h1 className="text-2xl font-bold text-white">Fyllo</h1>
        </div>
        <div className="flex gap-6 items-center">
            <p className="text-white text-[12px] md:text-[16px]">Features</p>
            <p className="text-white text-[12px] md:text-[16px]">Team</p>
            <p className="text-white text-[12px] md:text-[16px]">Sign In</p>
        </div>
    </header>
  )
}
