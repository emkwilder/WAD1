import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
  created:  { type: Date, default: Date.now },
  updated:  { type: Date, default: Date.now }
});

userSchema.pre("save", function(next) {
  this.updated = new Date();
  if (!this.created) this.created = new Date();
  next();
});

const User = mongoose.model("User", userSchema);
export default User;
