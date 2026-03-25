import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  userId: String,
  text: String,
  image: String,
  likes: [String],
  comments: [
    {
      userId: String,
      text: String
    }
  ]
});

export default mongoose.model("Post", postSchema);
