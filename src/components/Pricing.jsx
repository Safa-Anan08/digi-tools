import { FaCheck } from "react-icons/fa";
const Pricing = () => {
  return (
    <div className="py-20 bg-gray-50 text-center">
      
      <h2 className="text-3xl md:text-4xl font-bold">
        Simple, Transparent Pricing
      </h2>

      <p className="text-gray-500 mt-2">
        Choose the plan that fits your needs. Upgrade or downgrade anytime.
      </p>
       <div className="bg-gray-50 py-16">
  <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-6 mt-12 px-6 md:px-16">
        
        <div className="flex flex-col h-full justify-between  bg-white p-8 rounded-xl shadow-sm border-0 text-left ">
          <h3 className="text-lg font-semibold">Starter</h3>
          <p className="text-gray-500 text-sm">Perfect for getting started</p>

          <h2 className="text-3xl font-bold mt-4">$0<span className="text-sm text-gray-400">/Month</span></h2>

          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li className="flex items-center gap-2"><FaCheck className="text-green-500 text-xs" /> Access to free tools</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500 text-xs" /> Basic templates</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500 text-xs" /> Community support</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500 text-xs" /> project per month</li>
          </ul>

          <button className="mt-6 w-full bg-purple-600 text-white py-2 rounded-full">
            Get Started Free
          </button>
        </div>

        <div className="relative bg-purple-600 text-white p-8 rounded-xl shadow-lg text-left">
          
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-xs px-3 py-1 rounded-full">
            Most Popular
          </span>

          <h3 className="text-lg font-semibold">Pro</h3>
          <p className="text-purple-100 text-sm">Best for professionals</p>

          <h2 className="text-3xl font-bold mt-4">$29<span className="text-sm">/Month</span></h2>

          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-center gap-2"><FaCheck className="text-white text-xs" /> Access to all premium tools</li>
            <li className="flex items-center gap-2"><FaCheck className="text-white text-xs" /> Unlimited templates</li>
            <li className="flex items-center gap-2"><FaCheck className="text-white text-xs" /> Priority support</li>
            <li className="flex items-center gap-2"><FaCheck className="text-white text-xs" /> Unlimited projects</li>
            <li  className="flex items-center gap-2"><FaCheck className="text-white text-xs" /> Cloud sync</li>
            <li className="flex items-center gap-2"><FaCheck className="text-white text-xs" /> Advanced analytics</li>
          </ul>

          <button className="mt-6 w-full bg-white text-purple-600 py-2 rounded-full font-medium">
            Start Pro Trial
          </button>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm border-0 text-left">
          <h3 className="text-lg font-semibold">Enterprise</h3>
          <p className="text-gray-500 text-sm">For teams and businesses</p>

          <h2 className="text-3xl font-bold mt-4">$99<span className="text-sm text-gray-400">/Month</span></h2>

          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li className="flex items-center gap-2"><FaCheck className="text-green-500 text-xs" /> Everything in Pro</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500 text-xs" /> Team collaboration</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500 text-xs" /> Custom integrations</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500 text-xs" /> Dedicated support</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500 text-xs" /> SLA guarantee</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500 text-xs" /> Custom branding</li>
          </ul>

          <button className="mt-6 w-full bg-purple-600 text-white py-2 rounded-full">
            Contact Sales
          </button>
        </div>

      </div>
      </div></div>
    </div>
  );
};

export default Pricing;