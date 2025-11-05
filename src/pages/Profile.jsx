import { useEffect, useState } from "react";
import API from "../api/axios";
import PostCard from "../components/PostCard";

export default function Profile() {
  const [user, setUser] = useState({});
  const [posts, setPosts] = useState([]);
  const currentUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Fetch user info
        const resUser = await API.get(`/users/${currentUser.id}`);
        setUser(resUser.data);

        // Fetch posts by user
        const resPosts = await API.get(`/posts/user/${currentUser.id}`);
        setPosts(resPosts.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();
  }, [currentUser.id]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* User Info */}
      <div className="flex items-center gap-4 mb-6">
        {user.avatarUrl && (
          <img
            src={user.avatarUrl}
            alt="Avatar"
            className="w-16 h-16 rounded-full object-cover"
          />
        )}
        <div>
          <h1 className="text-2xl font-bold">{user.name}</h1>
          <p className="text-gray-500">{user.email}</p>
        </div>
      </div>

      {/* User’s Posts */}
      <div className="flex flex-col gap-4">
        {posts.length ? (
          posts.map((post) => (
            <PostCard key={post._id} post={post} onAction={() => {
              // Refresh posts after delete/edit
              setPosts(posts.filter(p => p._id !== post._id));
            }} />
          ))
        ) : (
          <p className="text-gray-500">No posts yet.</p>
        )}
      </div>
    </div>
  );
}
