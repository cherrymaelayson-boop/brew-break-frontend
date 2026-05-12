import moment from "moment";

export const mapAttendanceToEvents = (records = []) => {
  if (!Array.isArray(records)) return [];

  return records
    .filter(r => r && r.date) // ✅ guard
    .flatMap(record => {
      const events = [];

      // ✅ TIME IN
      if (record.check_in) {
        events.push({
          title: "Time In",
          start: moment(
            `${record.date} ${record.check_in}`,
            "YYYY-MM-DD HH:mm:ss"
          ).toISOString(),
          color: "#22c55e",
        });
      }

      // ✅ TIME OUT
      if (record.check_out) {
        events.push({
          title: "Time Out",
          start: moment(
            `${record.date} ${record.check_out}`,
            "YYYY-MM-DD HH:mm:ss"
          ).toISOString(),
          color: "#ef4444",
        });
      }

      return events;
    });
};
