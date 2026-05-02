
export default function FeatCard({el}) {
  return (
    <div className="w-[349px] h-[214px] flex flex-col justify-center items-center gap-[16px]">
      <img src={el.img} alt="" />
      <div className="w-full flex flex-col justify-center items-center gap-[8px]">
        <h1 className="text-white text-center text-[20px] font-bold">
          {el.title}
        </h1>
        <p className="text-white text-center text-[14px]">
          {el.desc}
        </p>
      </div>
    </div>
  );
}
