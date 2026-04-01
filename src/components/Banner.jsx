import bannerImg from "../assets/banner.png";
import playImg from "../assets/icons/Play.png";

const Banner = () => {
  return (
    <div className="bg-gray-50 py-16">
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
        
        <div className="max-w-xl">
        
          <span className="inline-flex items-center gap-2 bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm cursor-pointer group"> 
           <span className="w-2 h-2 rounded-full bg-purple-600 group-hover:bg-pink-500 transition"></span> New AI-Powered Tools Available
           </span>
           

          <h1 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
            Supercharge Your <br /> <span  className="text-4xl md:text-5xl font-bold text-purple-600">Digital Workflow </span>
          </h1>

          <p className="text-gray-500 mt-4">
            Access premium AI tools, design assets, templates and productivity software —
            all in one place. Start creating faster today.
          </p>

          <div className="mt-6 flex gap-4 flex-wrap">
            
            <button className="bg-purple-600 text-white px-6 py-3 rounded-full">
              Explore Products
            </button>

            <button className="border px-6 py-3 rounded-full flex items-center gap-2 text-purple-700 font-medium">
              <img src={playImg} className="w-5 h-5" />
              Watch Demo
            </button>

          </div>
        </div>

        <div className="flex justify-end">
          <img
            src={bannerImg}
            className="w-full max-w-lg"
          />
        </div>

      </div>

    </div>
  );
};

export default Banner;