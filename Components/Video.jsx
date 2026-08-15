import React, { useRef, useState } from 'react';
import { PI, PV } from '../src/assets/assets';
import gsap from 'gsap';

const Video = () => {

  const circleRef = useRef(null);

  const [isHover, setIsHover] = useState(false);

  const MoveHandler = (e) => {

    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left - 80;
    const y = e.clientY - rect.top - 80;

    gsap.to(circleRef.current, {
      x: x,
      y: y,
      duration: 0.5,
      ease: "power3.out",
    });

  };

  return (
    <div
      className="w-full overflow-hidden rounded-4xl mt-20 relative cursor-none"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      onMouseMove={MoveHandler}
    >

      {isHover ? (
        <video
          loop
          autoPlay
          muted
          src={PV}
          className="w-full min-h-150 object-cover"
        />
      ) : (
        <img
          src={PI}
          alt=""
          className="w-full min-h-150 object-cover"
        />
      )}

      <div
        ref={circleRef}
        className={`w-40 h-40 rounded-full bg-primary/80 flex justify-center items-center absolute top-0 left-0 
          ${isHover ? 'opacity-100' : 'opacity-50'}`
        }
      >
        <p>Lazarev</p>
      </div>

    </div>
  );
};

export default Video;