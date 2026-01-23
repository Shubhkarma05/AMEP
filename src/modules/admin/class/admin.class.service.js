const Class = require("../../teacher/classes/class.model");

exports.createClass = async (data, adminId) => {
  return await Class.create({
    ...data,
    created_by_admin_id: adminId
  });
};
