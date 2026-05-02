import img from "../assets/img1.png";
export default function HeroSection() {
  return (
    <div className="w-full py-2 flex justify-center items-center">
      <main className="w-full lg:w-183.5 flex flex-col justify-center items-center gap-[56px]">
        <img src={img} className="w-[304px] md:w-[660px]" />
        <div className="w-full flex justify-center items-center flex-col gap-[40px]">
          <h1 className="text-[20px] md:text-[40px] text-white font-bold text-center">
            All your files in one secure location, accessible anywhere.
          </h1>
          <p className="text-[14px] md:text-[20px] text-white text-center">
            Fylo stores all your most important files in one secure location.
            Access them wherever you need, share and collaborate with friends
            family, and co-workers.
          </p>
          <button className="w-[280px] rounded-[28px] py-[16px] cursor-pointer text-white bg-[#34A0CD]">
            Get Started
          </button>
        </div>
      </main>
    </div>
  );
}
