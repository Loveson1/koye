import Koye from "../assets/images/Koye.png";
import badge from "../assets/images/Most Popular.png";
import playstore from "../assets/images/play store.png";
import appstore from "../assets/images/app store.png";
import Doc from "../assets/images/3dicons-file-fav-dynamic-premium.png";
import Magic from "../assets/images/3dicons-magic-trick-dynamic-premium.png";
import zoom from "../assets/images/3dicons-zoom-dynamic-premium.png";

export default function Pricing() {
  const plans = [
    {
      id: "1",
      bgType: "color",
      bgValue: "#190F2E",
      plan: "Basic",
      amount: "₦700",
      period: "weekly",
      features: [
        "6 uploads ",
        "7 Exam question predictions",
        "9 assignment solutions",
      ],
      button: "Choose Basic",
      badge: null,
    },

    {
      id: "2",
      bgType: "color",
      bgValue: "#000000",
      plan: "Super",
      amount: "₦2,240 ",
      period: "monthly",
      features: [
        "Unlimited chats with Koye ",
        "28 Uploads",
        "15 Exam question predictions",
        "15 assignment solutions",
        " Access to better AI models",
      ],
      button: "Choose Super",
      badge: badge,
    },
    {
      id: "3",
      bgType: "color",
      bgValue: "#0C091A",
      plan: "Platinum",
      amount: "₦7,180 ",
      period: "monthly",
      features: [
        "Unlimited chats with Koye ",
        "35 Uploads",
        "18 Exam question predictions",
        "25 assignment solutions",
        " Access to the best AI models",
      ],
      button: "Choose Platinum",
      badge: null,
    },
  ];

  const datas = [
    {
      image: Doc,
      content: "#NoMoreCarryOver",
      subhead: "Koye will teach exactly what you need to ace exams.",
    },
    {
      image: Magic,
      content: "Predict Your Exam Qestions",
      subhead: "Don’t get caught unaware, be fully prepared",
    },
    {
      image: zoom,
      content: "Get the smartest AI models",
      subhead: "Koye is trained to help you understand any complex topic",
    },
  ];

  return (
    <div>
      <div className="container mt-[30px]">
        <h1 className="text-center mb-[140px]">Koye Premium</h1>

        <div className="flex gap-6 sm:gap-[100px]  max-lg:flex-col justify-center my-[50px]">
          {datas.map((data) => (
            <div key={data} className="space-y-2 text-center">
              <img src={data.image} alt="icons" className="mx-auto" />
              <p className="text-[20px] sm:text-[28px] font-medium">
                {data.content}
              </p>
              <p className="text-gray max-w-[300px] mx-auto">{data.subhead}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center  mb-[60px]">
          <h2 className=" inline px-9 py-3 font-normal bg-gradient-to-r from-purple to-darkPurple text-center rounded-[8px]">
            <strong>Launch Offer:</strong> 50% Off until /03/2026
          </h2>
        </div>
        <div className="  flex gap-[40px] max:md:justify-center  max-md:flex-col overflow-x-scroll sm:py-20 h-full">
          {plans.map((i) => (
            <div
              key={i.id}
              className={`rounded-3xl  mx-auto flex px-10 sm:px-16 flex-col relative transition-transform ${
                i.id === "2" ? "sm:-translate-y-[40px]" : ""
              } `}
              style={
                i.bgType === "image"
                  ? { backgroundImage: `url(${i.bgValue})` }
                  : { backgroundColor: i.bgValue }
              }
            >
              <div className="justify-between px-2  pt-[30px] pb-[20px] ">
                <p className="font-bold text-[24px]">{i.plan}</p>
                <div className="flex items-center mt-1 mb-5">
                  <p className="text-[28px]  ">{i.amount}</p>
                  <p className="text-[#6A6576] text-[18px]">{i.period}</p>
                </div>
                <ul className="list-inside space-y-2">
                  {i.features.map((feature) => (
                    <li className="list-disc" key={feature}>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="text-white rounded-full border-2 border-white text-[12px] mb-[30px] w-60 whitespace-nowrap py-2 mt-auto hover:bg-purple duration-500 ease-in-out">
                {i.button}
              </button>
              {i.badge && (
                <div>
                  <img
                    src={i.badge}
                    alt="badge"
                    className="absolute -top-10 -right-5 z-20 "
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="text-center sm:text-[32px] text-[20px] my-10">
          Try Koye free for 24 hours
        </p>
        <img src={Koye} alt="koye" className="mx-auto mt-[100px] mb-[30px]" />
        <p className="text-center sm:text-[36px] text-[24px] mb-[48px]">
          Your personal lecturer, on your phone.
        </p>

        <div className="flex gap-8  justify-center mb-[70px]">
          <button>
            <img src={appstore} alt="apple" className="w-[200px]" />
          </button>
          <button>
            <img src={playstore} alt="play" className="w-[200px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
