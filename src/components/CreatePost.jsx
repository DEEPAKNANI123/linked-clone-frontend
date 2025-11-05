import { useState } from "react";
import API from "../api/axios";
import axios from "axios";

export default function CreatePost({ onPosted }) {
  const [text, setText] = useState("");
  const [imageFile, setImageFile] = useState(null); // file object
  const [preview, setPreview] = useState(""); // preview URL for UI
  const [loading, setLoading] = useState(false);

  // Handle file selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file)); // show preview
  };

  // Upload image to Cloudinary
  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "your_preset_here"); // Cloudinary preset

    const res = await axios.post(
      "https://api.cloudinary.com/v1_1/<your_cloud_name>/image/upload",
      formData
    );
    return res.data.secure_url;
  };

  // Submit post
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return alert("Write something!");

    setLoading(true);
    let imageUrl = "";

    try {
      if (imageFile) {
        imageUrl = await uploadImage(imageFile); // upload to Cloudinary
      }

      await API.post("/posts", { text, image: imageUrl });
      setText("");
      setImageFile(null);
      setPreview("");
      if (onPosted) onPosted();
    } catch (err) {
      console.error(err);
      alert("Failed to post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="bg-white shadow-md rounded-2xl p-4 mb-4 hover:shadow-lg transition-shadow"
      onSubmit={handleSubmit}
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Say something..."
        className="w-full p-2 border rounded mb-2"
        disabled={loading}
      />

      <div className="flex items-center gap-2">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          disabled={loading}
        />
        <button
          type="submit"
          className="ml-auto py-1 px-3 rounded bg-[#0A66C2] text-white hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Posting..." : "Post"}
        </button>
      </div>

      {preview && (
        <img
          src={preview}
          alt="preview"
          className="mt-2 max-h-40 object-contain rounded"
        />
      )}
    </form>
  );
}
