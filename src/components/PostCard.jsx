import { useState } from "react";
import API from "../api/axios";
import { formatDistanceToNow } from "date-fns";

export default function PostCard({ post, onAction }) {
  const currentUser = JSON.parse(localStorage.getItem("user") || "null");
  const isOwner = currentUser?.id === post.author; // adjust if backend uses post.userId

  const [editing, setEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.text);

  // Like/Unlike post
  const handleLike = async () => {
    try {
      await API.post(`/posts/${post._id}/like`);
      if (onAction) onAction(); // refresh posts
    } catch (err) {
      console.error(err);
    }
  };

  // Delete post
  const deletePost = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await API.delete(`/posts/${post._id}`);
      if (onAction) onAction();
    } catch (err) {
      console.error(err);
    }
  };

  // Update post content
  const handleUpdate = async () => {
    try {
      await API.put(`/posts/${post._id}`, { text: editContent });
      setEditing(false);
      if (onAction) onAction();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-4 mb-4 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <div className="font-semibold">{post.authorName}</div>
          <div className="text-xs text-gray-500">
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </div>
        </div>

        {isOwner && (
          <div className="flex gap-2">
            <button
              onClick={() => setEditing(true)}
              className="text-sm text-[#0A66C2] hover:underline"
            >
              Edit
            </button>
            <button
              onClick={deletePost}
              className="text-sm text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Post Content */}
      <div className="mt-3">
        {editing ? (
          <div>
            <textarea
              className="border p-2 w-full rounded mb-2"
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
            />
            <button
              onClick={handleUpdate}
              className="bg-[#0A66C2] text-white px-4 py-1 rounded mr-2 hover:bg-blue-700"
            >
              Save
            </button>
            <button
              onClick={() => setEditing(false)}
              className="bg-gray-300 px-4 py-1 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        ) : (
          <p>{post.text}</p>
        )}
      </div>

      {/* Post Image */}
      {post.image && (
        <img
          src={post.image}
          alt="Post"
          className="mt-3 max-h-80 object-contain rounded"
        />
      )}

      {/* Like Button */}
      <div className="flex gap-4 mt-3">
        <button onClick={handleLike} className="text-sm hover:underline">
          {post.likes?.includes(currentUser?.id) ? "Unlike" : "Like"} (
          {post.likes?.length || 0})
        </button>
      </div>
    </div>
  );
}
