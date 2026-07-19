import mongoose, { Schema, InferSchemaType } from 'mongoose';

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
    minlength: 6,
    maxlength: 255
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    minlength: 6,
    maxlength: 255
  },
  password: {
    type: String,
    required: true,
    minlength: 8,
    maxlength: 1024
  },
  signupDate: {
    type: Date,
    default: Date.now
  }
});

export type IUser = InferSchemaType<typeof userSchema>;

const User = mongoose.model('User', userSchema);
export { User };
