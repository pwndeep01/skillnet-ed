const mongoose = require("mongoose");
const courseModel = require("../models/course.model");
const enrollmentModel = require("../models/enrollment.model");
const userModel = require("../models/user.model");

async function enrollCourse(req, res) {
  try {
    const userId = req.user.id;
    const { courseId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(404).json({
        message: "invalid course ID",
      });
    }

    const course = await courseModel.findById(courseId);
    const user = await userModel.findById(userId);

    if (!course) {
      return res.status(400).json({
        message: "course not found",
      });
    }

    const alreadyEnrolled = await enrollmentModel.findOne({
      user: userId,
      course: courseId,
    });

    if (alreadyEnrolled) {
      return res.status(400).json({
        message: "user already enrolled in this course",
        enrolled: !!alreadyEnrolled,
      });
    }

    const userEnroll = await enrollmentModel.create({
      user: userId,
      username: user.username,
      email: user.email,
      course: courseId,
    });

    return res.status(200).json({
      message: "user enrolled successfully",
      userEnroll,
      enrolled: !!userEnroll,
    });
  } catch (error) {
    return res.status(400).json({
      message: "error occurred",
      error: error.message,
    });
  }
}

async function getEnrolledCourses(req, res) {
  try {
    const userId = req.user.id;

    const enrollments = await enrollmentModel
      .find({
        user: userId,
      })
      .populate("course");

    return res.status(200).json({
      message: "user enrolled courses fetched successfully",
      enrollments,
    });
  } catch (error) {
    return res.status(500).json({
      message: "error occurred",
      error: error.message,
    });
  }
}

async function checkEnrollment(req, res) {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        message: "invalid course ID",
      });
    }

    const course = await courseModel.findById(id);

    if (!course) {
      return res.status(400).json({
        message: "course not found",
      });
    }

    const alreadyEnrolled = await enrollmentModel.findOne({
      user: userId,
      course: id,
    });

    return res.status(200).json({
      message: "user already enrolled in this course",
      enrolled: !!alreadyEnrolled,
    });
  } catch (error) {
    return res.status(400).json({
      message: "error occurred",
      error: error.message,
    });
  }
}

module.exports = { enrollCourse, getEnrolledCourses, checkEnrollment };
