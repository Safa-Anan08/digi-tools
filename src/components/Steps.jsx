import userImg from "../assets/icons/user.png";
import packageImg from "../assets/icons/package.png";
import rocketImg from "../assets/icons/rocket.png";
const Steps = () => {
  const steps = [
    {
      id: "01",
      title: "Create Account",
      desc: "Sign up for free in seconds. No credit card required to get started.",
      icon: <img src={userImg}/>,
    },
    {
      id: "02",
      title: "Choose Products",
      desc: "Browse our catalog and select the tools that fit your needs.",
      icon: <img src={packageImg}/>,
    },
    {
      id: "03",
      title: "Start Creating",
      desc: "Download and start using your premium tools immediately.",
      icon: <img src={rocketImg}/>,
    },
  ];

  return (
    <div className="py-20 bg-gray-100 text-center ">
      <h2 className="text-3xl md:text-4xl font-bold ">
        Get Started In 3 Steps
      </h2>
      <p className="text-gray-500 mt-2">
        Start using premium digital tools in minutes, not hours.
      </p>
       <div className="py-16 bg-gray-100 ">
      <div className="max-w-7xl mx-auto px-6 mt-12 grid md:grid-cols-3 gap-6">
        {steps.map((step) => (
          <div
            key={step.id}
            className="relative bg-white border-0 rounded-xl p-8 shadow-sm hover:shadow-md transition"
          >

            <span className="absolute top-4 right-4 text-xs bg-purple-600 text-purple-100 px-2 py-1 rounded-full">
              {step.id}
            </span>

  
            <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-purple-100 text-2xl">
              {step.icon}
            </div>

            <h3 className="mt-6 font-semibold text-lg">
              {step.title}
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default Steps;
