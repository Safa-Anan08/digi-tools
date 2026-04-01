const Stats = () => {
  return (
    <div className="bg-purple-600 text-white py-10">
      <div className="grid grid-cols-3 text-center">
        <div className=" border-r border-gray-200 md:border-r">
          <h2 className="text-3xl font-bold">50K+</h2>
          <p>Active Users</p>
        </div>
        <div className=" border-r border-gray-200 md:border-r">
          <h2 className="text-3xl font-bold">200+</h2>
          <p>Premium Tools</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">4.9</h2>
          <p>Rating</p>
        </div>
      </div>
    </div>
  );
};
export default Stats;