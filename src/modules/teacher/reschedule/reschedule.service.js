const Timetable = require("../timetable/timetable.model");
const Curriculum = require("../curriculum/curriculum.model");
const Reschedule = require("./reschedule.model");

exports.rescheduleLecture = async (data) => {
  const { timetableId, newDay, newTime, reason, type } = data;

  const slot = await Timetable.findById(timetableId);

  await Reschedule.create({
    teacher_id: slot.teacher_id,
    class_id: slot.class_id,
    topic_id: slot.topic_id,
    reason,
    type,
    old_day: slot.day,
    old_time: slot.time,
    new_day: newDay,
    new_time: newTime
  });

  slot.day = newDay;
  slot.time = newTime;
  slot.is_rescheduled = true;
  await slot.save();

  await Curriculum.updateOne(
    { "chapters.topics._id": slot.topic_id },
    { $set: { "chapters.$[].topics.$[t].is_rescheduled": true } },
    { arrayFilters: [{ "t._id": slot.topic_id }] }
  );
};
