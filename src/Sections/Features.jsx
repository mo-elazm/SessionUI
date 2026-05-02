import FeatCard from "../Componants/FeatCard";
import icon1 from "../assets/Icon Container.svg";
export default function Features() {
  const featCards = [
    {
      img: icon1,
      title: "Access your files, anywhere",
      desc: "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere.",
    },
    {
      img: icon1,
      title: "Security you can trust",
      desc: "2-factor authentication and user-controlled encryption are just a couple of the security features we allow to help secure your files.",
    },
    {
      img: icon1,
      title: "Real-time collaboration",
      desc: "Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required.",
    },
    {
      img: icon1,
      title: "Store any type of file",
      desc: "Whether you're sharing holidays photos or work documents, Fylo has you covered allowing for all file types to be securely stored and shared.",
    },
  ];
  return (
    <div className="w-full py-2 flex justify-center items-center">
      <main className="w-full lg:w-[907px] flex flex-col md:flex-row justify-between items-center flex-wrap gap-4">
        {featCards.map((el, index) => {
          return <FeatCard key={index} el={el} />;
        })}
      </main>
    </div>
  );
}
