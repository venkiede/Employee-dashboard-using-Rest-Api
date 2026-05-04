const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    username: { type: String, required: [true, "Username is required"], trim: true },
    email: { type: String, required: [true, "Email is required"], unique: true, trim: true, lowercase: true },
    phone: { type: String, required: [true, "Phone is required"], trim: true },
    website: { type: String, required: [true, "Website is required"], trim: true },
    company: { type: String, required: [true, "Company is required"], trim: true },
    city: { type: String, required: [true, "City is required"], trim: true },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Employee", employeeSchema, "employees");
