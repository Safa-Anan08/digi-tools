import bannerImg from "../assets/banner.png";
const Banner = () => {
  return (
    <div className="grid md:grid-cols-2 items-center px-10 py-16 bg-gray-50">
      
      <div>
        <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm">
          New AI Tools Available
        </span>

        <h1 className="text-5xl font-bold mt-4 leading-tight">
          Supercharge Your <br /> Digital Workflow
        </h1>

        <p className="text-gray-500 mt-4">
          Access premium AI tools, templates & assets in one place.
        </p>

        <div className="mt-6 flex gap-4">
          <button className="bg-purple-600 text-white px-6 py-3 rounded-full">
            Explore Products
          </button>

          <button className="border px-6 py-3 rounded-full">
            Watch Demo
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