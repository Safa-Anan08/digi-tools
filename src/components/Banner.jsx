import bannerImg from "../assets/banner.png";
import playImg from "../assets/icons/Play.png";
const Banner = () => {
  return (
    <div className="grid md:grid-cols-2 items-center px-10 py-16 bg-gray-50">
      
      <div>
        <span className="bg-blue-100 text-purple-600 px-3 py-1 rounded-full text-sm">
          New AI-Powered Tools Available
        </span>

        <h1 className="text-5xl font-bold mt-4 leading-tight">
          Supercharge Your <br /> Digital Workflow
        </h1>

        <p className="text-gray-500 mt-4">
          Access premium AI tools,design assets, templates and productivity software-all in one place.Start creating faster today.
        </p>

        <div className="mt-6 flex gap-4">
          <button className="bg-purple-600 text-white px-6 py-3 rounded-full">
            Explore Products
          </button>

          <button className="border px-6 py-3 rounded-full flex items-center gap-2 text-purple-700 font-bold">
           <img src={playImg} className=" w-6 h-6"  /> Watch Demo
          </button>
        </div>
      </div>

      <div className="mt-10 md:mt-0">
       <img src={bannerImg} className="rounded-lg shadow-md" />
      </div>
    </div>
  );
};
export default Banner;