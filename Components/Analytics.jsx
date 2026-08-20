
import React, { useState } from "react";
import { CTAContent } from "../src/assets/assets";

const Analytics = () => {
  const [isActive, setIsActive] = useState(null);

  return (
    <div className="w-full my-20">

      {/* First 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CTAContent.slice(0, 3).map((e, idx) => (
          <div
            key={idx}
            className="
              relative flex flex-1 flex-col
              max-w-full h-100
              justify-between
              bg-black/30
              p-10
              rounded-3xl
              text-gray-300
              overflow-hidden
            "
            onMouseEnter={() => setIsActive(idx)} 
          >
            <span className="text-2xl">
              / 0{idx + 1}
            </span>

            <div>
              <h2 className="text-[5vw] font-semibold">
                {e.Title}
              </h2>

              <p className="text-2xl">
                {e.P}
              </p>
            </div>

            {isActive === idx && (
              <video
                autoPlay
                muted
                loop
                src={e.BV}
                className="
                  absolute top-0 left-0
                  w-full h-full
                  object-cover
                  -z-10
                "
              />
            )}
          </div>
        ))}
      </div>

      {/* Last 2 Cards */}
      <div className="my-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {CTAContent.slice(3).map((e, idx) => (
          <div
            key={idx + 4}
            className="
              relative flex flex-1 flex-col
              w-full max-w-full h-100
              justify-between
              bg-black/30
              p-10
              rounded-3xl
              text-gray-300
              overflow-hidden
            "
            onMouseEnter={()=> setIsActive(true)}
            onMouseLeave={()=> setIsActive(false)}
          >
            <span className="text-2xl">
              / 0{idx + 4}
            </span>

            <div>
              <h2 className="text-[3vw] font-semibold">
                {e.Title}
              </h2>

              <p className="text-2xl">
                {e.P}
              </p>
            </div>

            <div
              className={`
                ${isActive === (idx + 4) ? 'h-full' : 'h-0'}
                absolute left-0 bottom-0
                w-full
                hover:h-full
                transition-all duration-700
                bg-primary
                -z-10
              `}
            />
          </div>
        ))}
      </div>

    </div>
  );
};

export default Analytics;
