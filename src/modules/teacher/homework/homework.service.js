const Homework = require("./homework.model");

exports.createHomework = async (data) => {
  return await Homework.create(data);
};

exports.getHomeworkByClass = async (classId) => {
  return await Homework.find({ class_id: classId });
};
