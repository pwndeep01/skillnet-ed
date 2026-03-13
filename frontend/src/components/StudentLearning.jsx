import { useEffect, useState } from "react";
import { getStudentEnrolledCourses } from "../config/axios";
import "../styles/StudentLearning.css";
import { useNavigate } from "react-router-dom";

const StudentLearning = () => {
  const [courses, setCourses] = useState([]);
  const navigate =  useNavigate()

  const studentEnrolledIn = async () => {
    try {
      const res = await getStudentEnrolledCourses();
      setCourses(res.data.enrollments);
      // console.log(res.data);
    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/login");
        return;
      }
      console.log(error.response?.data);
    }
  };

  useEffect(() => {
    studentEnrolledIn();
  }, []);

  return (
    <div>
      <div className="studentLearningPage">
        {courses &&
          courses.map((data) => (
            <div className="courseCard" key={data.course._id}>
              <img
                className="cardImg"
                src={data.course.thumbnail}
                alt="image"
              />
              <h4 className="title">{data.course.title}</h4>
              <p className="desc">{data.course.description}</p>
              <div className="buttonCon">
                <button
                  className="button"
                  onClick={() => navigate(`/courses/${data._id}`)}
                >
                  Start Learning
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default StudentLearning;
