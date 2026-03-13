import { useState } from "react";
import { updateCourse } from "../config/axios";
import { useNavigate, useParams } from "react-router-dom";
import GetAllCourses from "./GetAllCourses";
import { toast } from "react-toastify";
import "../styles/Admin.css";

const UpdateCourse = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await updateCourse(id, {
        title,
        description,
        price,
        thumbnail,
      });
      // console.log(res.data);
      toast.success("Course Updated")
      navigate("/admin");
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error("All Fields Required")
    }
  };

  return (
    <>
    <div className="updatePage">
      <h1 className="heading">Update Course</h1>
      <div className="allCourse">
        <GetAllCourses />
      </div>
      <div className="formContainer">
        <form className="form" onSubmit={submitHandler}>
          <input
          className="title box"
            type="text"
            placeholder="Course Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <br />

          <input
          className="desc box"
            placeholder="Course Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <br />

          <input
          className="box"
            type="number"
            placeholder="Course Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <br />

          <input
          className="box"
            type="text"
            placeholder="Thumbnail URL"
            value={thumbnail}
            onChange={(e) => setThumbnail(e.target.value)}
          />

          <br />

          <button className="button" type="submit">Update Course</button>
        </form>
      </div>
    </div>
    </>
  );
};

export default UpdateCourse;
