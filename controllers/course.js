/*
    Instruction: setup the course controller with the following functions:
    - getCourses - Retrieve all courses (use `populate()` to get instructor details)
    - getCourse - Retrieve a specific course (use `populate()` to get instructor details)
    - AddNewCourse - Add a new course
    - updateCourse - Update a course
    - deleteCourse - Delete a course
*/

const Course = require("../models/course");

const getCourses = async (req, res) => {
    try {
        const { category, sort, page = 1, limit = 10 } = req.query;

        const filter = {};
        if (category) filter.category = category;

        const sortOption = sort ? { [sort]: 1 } : { date: 1 };

        const events = await Course.find(filter)
        .populate("instructor")
        .sort(sortOption)
        .skip((page - 1) * limit)
        .limit(Number(limit));

        const total = await Course.countDocuments(filter);

        res.json({ total, page: Number(page), limit: Number(limit), events});
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id).populate("instructor");
        if (!course) return res.status(404).json({ message: "Course not found" });
        res.json(course);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const AddNewCourse = async (req, res) => {
    try {
        const course = new Course(req.body);
        const saved = await course.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateCourse = async (req, res) => {
    try {
        const updated = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updated) return res.status(404).json({ message: "Course not found" });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteCourse = async (req, res) => {
    try {
        const deleted = await Course.findByIdAndDelete(
            req.params.id
        );
        if (!deleted) return res.status(404).json({ message: "Course not found"});
        res.json({ message: "Course deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getCourses, getCourse, AddNewCourse, updateCourse, deleteCourse };