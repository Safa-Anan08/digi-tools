import spotify from "../assets/footer/spotify.png";
import tw from "../assets/footer/twitter.png";
import youtube from "../assets/footer/youtube-podcast.png";

const Footer = () => {
  return (
    <footer className="bg-[#0D1321] text-gray-300 pt-16 pb-8 px-6 md:px-16">
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
        
        <div className="">
          <h2 className="text-2xl font-bold text-white">DigiTools</h2>
          <p className="mt-4 text-sm text-gray-400 leading-relaxed max-w-sm">
            Premium digital tools for creators,<br /> professionals, and businesses.
            <br />Work smarter with our suite of powerful tools.
          </p>
        </div>


        <div>
          <h3 className="text-white font-semibold mb-4">Product</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Features</li>
            <li className="hover:text-white cursor-pointer">Pricing</li>
            <li className="hover:text-white cursor-pointer">Templates</li>
            <li className="hover:text-white cursor-pointer">Integrations</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Press</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Documentation</li>
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Community</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
       
        </div>
          <div>
          <h3 className="text-white font-semibold mb-4">Social Links</h3>


          <div className="flex gap-3 mt-5">
            
            <div className="w-9 h-9 flex items-center justify-center bg-[#1A2238] rounded-full hover:bg-purple-600 cursor-pointer">
              <img src={spotify} alt="fb" className="w-4 h-4" />
            </div>

            <div className="w-9 h-9 flex items-center justify-center bg-[#1A2238] rounded-full hover:bg-purple-600 cursor-pointer">
              <img src={tw} alt="tw" className="w-4 h-4" />
            </div>

            <div className="w-9 h-9 flex items-center justify-center bg-[#1A2238] rounded-full hover:bg-purple-600 cursor-pointer">
              <img src={youtube} alt="gh" className="w-4 h-4" />
            </div>

          </div>
        </div>
   
      </div>

      <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">

       <p>© 2026 DigiTools. All rights reserved.</p>

    <div className="flex gap-4">
    <span className="hover:text-white cursor-pointer">Privacy Policy</span>
    <span className="hover:text-white cursor-pointer">Terms of Service</span>
    <span className="hover:text-white cursor-pointer">Cookies</span>
     </div>

</div>

    </footer>
  );
};

export default Footer;