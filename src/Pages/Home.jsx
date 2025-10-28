import React from "react";

export const Home = () => {
  return (
    <>
      <div className="flex relative bg-green-600 mt-5 content-between justify-items-center">
        <div className="bg-red-500 absolute top-20 grow">1</div>
        <div className="bg-blue-500 relative top-10 grow">2</div>
        <div className="bg-yellow-500 grow">3</div>
        <div className="bg-purple-500 grow">4</div>
        <div className="bg-gray-500 grow">5</div>
      </div>
    </>
  );
};
