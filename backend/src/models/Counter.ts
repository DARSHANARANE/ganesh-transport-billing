
import mongoose, { Schema, Document } from "mongoose";

interface ICounter extends Document {
  date: string;
  sequence: number;
}

const counterSchema = new Schema<ICounter>({
  date: {
    type: String,
    required: true,
    unique: true,
  },
  sequence: {
    type: Number,
    default: 0,
  },
});

const Counter = mongoose.model<ICounter>("Counter", counterSchema);

export default Counter;
