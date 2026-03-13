import { useContext, useEffect, useState } from "react";
import {
  checkIsEnrolled,
  deleteCourse,
  enrollInCourse,
  getCourseById,
} from "../config/axios";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import "../styles/CourseDetails.css";

const GetCourseById = () => {
  const [course, setCourse] = useState([]);
  const [isEnrolled, setIsEnrolled] = useState("");
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const getCourseHandler = async () => {
    try {
      const res = await getCourseById(id);
      // console.log(res.data.course);
      setCourse(res.data.course);
      // console.log(res.data.message);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const checkEnrollment = async () => {
    try {
      const res = await checkIsEnrolled(id);
      // console.log("Check enrollment:", res.data);
      setIsEnrolled(res.data.enrolled);
    } catch (error) {
      console.log(error);
      console.log(error.response?.data);
    }
  };

  const enrollHandler = async () => {
    try {
      const res = await enrollInCourse({ courseId: id });
      // console.log(res.data.message);
      toast.success("User Enrolled Successfully");
      setIsEnrolled(true);
    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/login");
        return;
      }
      console.log(error.response?.data);
    }
  };

  const deleteCourseHandler = async () => {
    try {
      const res = await deleteCourse(id);
      // console.log(res.data);
      toast.success("Course Deleted")
      navigate(-1);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  useEffect(() => {
    getCourseHandler();
    checkEnrollment();
  }, []);

  return (
    <>
      <div>
        {course && (
          <div className="courseDetailsPage" key={course._id}>
            <h2 className="title">{course.title}</h2>
            <div className="container">
              <p className="desc">{course.description}</p>
              <img className="img" src={course.thumbnail} alt="image" />
            </div>
            <p className="price">
              <span className="priceSpan">Price: </span>
              {course.price}
            </p>
            <div className="buttonContainer">
              <button
                className="button"
                onClick={enrollHandler}
                disabled={isEnrolled}
              >
                {isEnrolled ? "Enrolled" : "Enroll Now"}
              </button>
              {user?.role === "admin" && (
                <button className="buttonAdmin" onClick={deleteCourseHandler}>
                  Delete Course
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default GetCourseById;
