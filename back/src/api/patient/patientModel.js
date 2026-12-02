import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const PatientSchema = new Schema({
  name: String,
  dateOfBirth:  Date,
  age: Number,
  gender: {type: String, enum:["Male", "Female"]},
  priority: {type: String, enum: ["Green","Yellow","High"]},
  admitted: Boolean,
  created_at: Date,
  admitted_at: Date
});

export default mongoose.model('Patient', PatientSchema);