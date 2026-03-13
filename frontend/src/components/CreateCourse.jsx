import React, { useState } from "react";
import { createCourse } from "../config/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/CreateCourse.css"

const CreateCourse = () => {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const navigate = useNavigate() 

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await createCourse({title, description, price, thumbnail})
      // console.log(res.data);
      navigate("/admin")
      toast.success("Course Created")
    } catch (error) {
      toast.error("All Fields Required")
        console.log(error.response?.data || error.message);
    }
};

  return (
    <div className="createCoursePage">

      <h1 className="heading">Create Course</h1>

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

          <button className="button" type="submit">Create Course</button>
        </form>
      </div>

    </div>
  );
};

export default CreateCourse;