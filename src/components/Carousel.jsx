import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";

export default function Carousel({ children }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const length = children.length - 1;
  let timerRef = useRef(null);
  const handlePrev = () => {
    clearInterval(timerRef.current)
    setCurrentIndex((prev) => {
       return prev === 0 ? length : prev-1
    });
  };


  const handleNext = () => {
    clearInterval(timerRef.current)
    setCurrentIndex((prev) => {
        return prev === length ? 0 : prev + 1
    });
  };

  const autoPlay = () => {
    timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
           return prev === length ? 0 : prev + 1
        })
    }, 2000)
  }

  const onBulletsClick = (index) => {
    clearInterval(timerRef.current)
    setCurrentIndex(index)
  }

  const handleMouseEnter = () => {
    clearInterval(timerRef.current)
  }

const handleMouseLeave = () => {
    autoPlay()
  }

  useEffect(() => {
    autoPlay()
    return () => clearInterval(timerRef.current)
  }, [])

  return (
    <>
      <div className="slider-wrapper" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        {children.map((item, index) => {
          return (
            <div
              key={index}
              className={`${
                index === currentIndex ? "active" : ""
              } slider-image`}
            >
              {item}
            </div>
          );
        })}

         <div className="slider-navigation">
            <button onClick={() => handlePrev()}>{'<'}</button>
            <button onClick={handleNext}>{'>'}</button>
        </div>
      </div>
      <div className="bullets">
        {children.map((item,index)=> (
            <span key={index} onClick={() => onBulletsClick(index)} className={`bullet ${currentIndex === index ? 'active' : ''} `}></span>
        ))}
      </div>
      <div className="slider-clounts">
            { currentIndex+1} / {length+1}
      </div>
    </>
  );
}
