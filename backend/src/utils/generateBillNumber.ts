
import Counter from "../models/Counter.js";

const generateBillNumber = async (): Promise<string> => {
  // Get current date in Indian timezone
  const dateParts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const parts = Object.fromEntries(
    dateParts.map(({ type, value }) => [type, value])
  );

  const date = `${parts.year}${parts.month}${parts.day}`;

  // Atomically increment the daily sequence
  const counter = await Counter.findOneAndUpdate(
    { date },
    { $inc: { sequence: 1 } },
    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
    }
  );

  if (!counter || counter.sequence > 9999) {
    throw new Error("Daily bill number limit exceeded");
  }

  return `${date}${String(counter.sequence).padStart(4, "0")}`;
};

export default generateBillNumber;
