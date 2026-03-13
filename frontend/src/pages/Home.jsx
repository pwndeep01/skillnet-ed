import GetAllCourses from "../components/GetAllCourses";
import "../styles/Home.css";
import { gsap } from "gsap";
import Navbar from "../components/Navbar";
import { useEffect, useRef } from "react";

const Home = () => {
   const headingRef = useRef(null);
  const imgRef = useRef(null);
  const statsRef = useRef([]);
  const subHeadingRef = useRef(null);

  useEffect(() => {
    gsap.from(headingRef.current, {
      y: -20,
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.from(imgRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      delay: 0.2,
      ease: "power2.out",
    });

    gsap.from(statsRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      delay: 0.3,
      stagger: 0.2,
      ease: "power2.out",
    });

    gsap.from(subHeadingRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      delay: 0.5,
      ease: "power2.out",
    });
  }, []);

  return (
    <div>
      <Navbar />

      <div className="head">
        <h1  ref={headingRef} className="heading">Shape Your Future With The Right Knowledge</h1>
        <img
          ref={imgRef}
          className="headingImg"
          src="https://www.globalu.com/media/zavfoqgg/online_courses.svg"
          alt=""
        />
      </div>
        <div className="heading2">
        {["100% Satisfaction", "12+ Years of Experience", "20+ Total Courses"].map((stat, index) => (
          <div
            key={index}
            ref={(el) => (statsRef.current[index] = el)}
          >
            <div className="head1">{stat.split(" ")[0]}</div>
            <p className="head2">{stat.split(" ").slice(1).join(" ")}</p>
          </div>
        ))}
      </div>

    
      <div ref={subHeadingRef} className="heading3">
        <div className="head1">Courses Designed for Success</div>
        <p className="head2">
          Start your journey with courses that build real-world skills and
          knowledge Get access to high-quality courses taught by industry
          professionals.
        </p>
      </div>
      <GetAllCourses />
    </div>
  );
};

export default Home;
