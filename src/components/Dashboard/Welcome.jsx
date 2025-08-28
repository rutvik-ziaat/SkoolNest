import React from "react";

const Welcome = ({ name }) => {
  return (
    <div className="bg-[#063F6C] h-22 text-white p-4 rounded">
      <h1 className="text-[22px] font-bold font-nunito">
        Welcome Back {name}
      </h1>
      <p className="text-base font-nunito">Have a Good Day at Work</p>
    </div>
  );
};

export default Welcome;
