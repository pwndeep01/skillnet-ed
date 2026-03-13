const { mongoose } = require("mongoose");
const courseModel = require("../models/course.model");


async function getAllCourses(req,res){
  try {
    const courses = await courseModel.find()

    return res.status(200).json({
      message:"all courses fetched",
      courses
    })
  } catch (error) {
    return res.status(500).json({
      message:"error occurred",
      error: error.message
    })
  }
}

async function createCourse(req, res) {
  try {
    const { title, description, price, thumbnail } = req.body;

    if (!title || !price) {
      return res.status(400).json({
        message: "Title and price are required",
      });
    }

    const course = await courseModel.create({
      title,
      description,
      price,
      thumbnail,
    });

    return res.status(201).json({
      message: "course created successfully",
      course,
    });
  } catch (error) {
    return res.status(500).json({
      message: "error creating course",
      error: error.message,
    });
  }
}

async function getCourseById(req, res) {
  try {
    const { id } = req.params;

    const course = await courseModel.findById(id);

    if (!course) {
      res.status(404).json({
        message: "course not found",
      });
    }

    return res.status(200).json({
      message: "course fetched successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: "error occurred",
      error: error.message,
    });
  }
}

async function updateCourse(req, res) {
  try {
    const { id } = req.params;
    const { title, description, price, thumbnail } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "course id invalid",
      });
    }

    const course = await courseModel.findByIdAndUpdate(
      id,
      {
        title,
        description,
        price,
        thumbnail,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!course) {
      return res.status(404).json({
        message: "course not found",
      });
    }

    return res.status(200).json({
      message: "course updated successfully",
      course,
    });
  } catch (error) {
    return res.status(500).json({
      message: "error occurred",
      error: error.message,
    });
  }
}

async function deleteCourse(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "invalid course id",
      });
    }

    const course = await courseModel.findByIdAndDelete(id);

    if (!course) {
      return res.status(404).json({
        message: "course not found",
      });
    }

    return res.status(200).json({
      message: "course deleted successfully",
      course
    });

  } catch (error) {
    return res.status(500).json({
      message: "error occurred",
      error: error.message,
    });
  }
}

module.exports = { getAllCourses, createCourse, getCourseById, updateCourse, deleteCourse };
