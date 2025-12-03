import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "remixicon/fonts/remixicon.css";

const avatarSources = [
  { label: "Illustration", value: "illustration", url: "https://api.dicebear.com/7.x/avataaars/svg?seed=" },
  { label: "Cartoon", value: "cartoon", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=" },
  { label: "Sketchy", value: "sketchy", url: "https://api.dicebear.com/7.x/croodles/svg?seed=" },
  { label: "Robots", value: "robots", url: "https://api.dicebear.com/7.x/bottts/svg?seed=" },
  { label: "Art", value: "art", url: "https://api.dicebear.com/7.x/pixel-art/svg?seed=" },
  { label: "Male", value: "male", url: "https://randomuser.me/api/portraits/men" },
  { label: "Female", value: "female", url: "https://randomuser.me/api/portraits/women" }
];

const App = () => {
  const [avatar, setAvatar] = useState("");
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState("male");

  const getRandomId = () => Math.floor(Math.random() * 90) + 1;

  const generate = () => {
    setLoading(true);
    const selected = avatarSources.find(a => a.value === type);

    if (!selected) return;

    const url =
      type === "male" || type === "female"
        ? `${selected.url}/${getRandomId()}.jpg`
        : `${selected.url}${Date.now()}`;

    const img = new Image();
    img.src = url;

    img.onload = () => {
      setAvatar(url);
      setLoading(false);
    };

    img.onerror = () => {
      toast.error("Failed to load avatar. Try again.");
      setLoading(false);
    };
  };

  const copyLink = () => {
    if (!avatar) return;
    navigator.clipboard.writeText(avatar);
    toast.success("Copied!");
  };

  const download = () => {
    if (!avatar) return;
    const a = document.createElement("a");
    a.href = avatar;
    a.download = `avatar_${Date.now()}.jpg`;
    a.click();
  };

  useEffect(() => {
    generate();
  }, [type]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center text-white p-4">

      <div className="bg-white/10 backdrop-blur-md border border-slate-700 rounded-2xl p-8 w-full max-w-md shadow-lg flex flex-col items-center gap-6">

        {/* Avatar */}
        <div>
          {loading ? (
            <div className="avatar-loader" />
          ) : (
            <img
              src={avatar}
              alt="avatar"
              className="w-32 h-32 rounded-full border-4 animated-border shadow-md object-cover"
            />
          )}
        </div>

        <div className="text-center">
          <h1 className="text-2xl font-semibold">Avatar Generator</h1>
          <p className="text-slate-300 text-sm">Generate random avatars instantly</p>
        </div>

        {/* Selection */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="bg-slate-900/60 w-full p-3 rounded-xl border border-slate-600 focus:outline-none"
        >
          {avatarSources.map(a => (
            <option key={a.value} value={a.value}>
              {a.label}
            </option>
          ))}
        </select>

        {/* URL display */}
        <div className="bg-slate-900/60 w-full p-3 rounded-xl text-xs flex justify-between items-center gap-3">
          <span className="truncate">{avatar}</span>
          <i className="ri-file-copy-line text-xl cursor-pointer hover:text-yellow-400" onClick={copyLink}></i>
        </div>

        {/* Buttons */}
        <div className="flex w-full gap-3">
          <button
            onClick={generate}
            className="flex-1 bg-pink-600 py-2 rounded-xl font-medium hover:opacity-90 transition"
          >
            <i className="ri-refresh-line mr-1"></i> Refresh
          </button>

          <button
            onClick={download}
            className="flex-1 bg-green-600 py-2 rounded-xl font-medium hover:opacity-90 transition"
          >
            <i className="ri-download-line mr-1"></i> Download
          </button>
        </div>

      </div>

      <ToastContainer />
    </div>
  );
};

export default App;
