import mongoose, { Document, Schema } from "mongoose";

export interface IName extends Document {
  name: string;
}

const nameSchema = new Schema<IName>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Name = mongoose.model<IName>("Name", nameSchema);
