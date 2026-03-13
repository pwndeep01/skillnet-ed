import { useContext, useEffect, useState } from "react";
import { getAllCourses } from "../config/axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/AllCourses.css"
import Navbar from "./Navbar";


const GetAllCourses = () => {
  const [course, setCourse] = useState([]);
  const navigate = useNavigate()
  const {user} = useContext(AuthContext)

  const getCourseHandler = async () => {
    try {
      const res = await getAllCourses();
      setCourse(res.data.courses);
    } catch (error) {
        console.log(error.response?.data)
    }
  };
  useEffect(() => {
    getCourseHandler();
  },[]);

  return (
    <>
      <div className="allCoursePage">
        {course &&
          course.map((data) => (
            <div className="courseCard" key={data._id}>
              <img className="cardImg" src={data.thumbnail} alt="image" />
              <h4 className="title">{data.title}</h4>
              <p className="desc">{data.description}</p>
              <p className="price"><span className="priceSpan">Price: </span> ₹{data.price}</p>
              <div className="buttonContainer">
                <button className="button" onClick={() => navigate(`/courses/${data._id}`)}>
                View Course
              </button>
              {user?.role =='admin' && (<button className="buttonAdmin"  onClick={() => navigate(`/admin/update-course/${data._id}`)}>
                Update Course
              </button>)}     
                </div>         
            </div>
          ))}
      </div>
    </>
  );
};

export default GetAllCourses;
