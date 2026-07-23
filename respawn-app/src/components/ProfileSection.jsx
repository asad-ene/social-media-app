import { useState, useRef } from "react";
import { Grid3x3, Clapperboard, Library, Plus, X } from "lucide-react";
import { HUBS } from "./GameHubs";

const ME = { name: "you", handle: "@you", initial: "Y", color: "from-orange-600 to-red-700" };

// Games the user is following by default, before they customize their library.
const DEFAULT_LIBRARY = ["ultrakill", "ds3"];

export default function ProfileSection() {
  const [tab, setTab] = useState("posts");
  const [images, setImages] = useState([]);
  const [clips, setClips] = useState([]);
  const [library, setLibrary] = useState(DEFAULT_LIBRARY);
  const [bio, setBio] = useState("");
  const [editingBio, setEditingBio] = useState(false);
  const [bioDraft, setBioDraft] = useState("");
  const [shareNotice, setShareNotice] = useState(false);
  const imageInputRef = useRef(null);
  const clipInputRef = useRef(null);

  const inLibrary = HUBS.filter((h) => library.includes(h.id));
  const notInLibrary = HUBS.filter((h) => !library.includes(h.id));

  const handleAddImages = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const next = files.map((f, i) => ({ id: `img-${Date.now()}-${i}`, url: URL.createObjectURL(f) }));
    setImages((prev) => [...next, ...prev]);
    e.target.value = "";
  };

  const handleAddClips = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const next = files.map((f, i) => ({ id: `clip-${Date.now()}-${i}`, url: URL.createObjectURL(f) }));
    setClips((prev) => [...next, ...prev]);
    e.target.value = "";
  };

  const removeImage = (id) => setImages((prev) => prev.filter((i) => i.id !== id));
  const removeClip = (id) => setClips((prev) => prev.filter((c) => c.id !== id));
  const addToLibrary = (id) => setLibrary((prev) => (prev.includes(id) ? prev : [...prev, id]));
  const removeFromLibrary = (id) => setLibrary((prev) => prev.filter((h) => h !== id));

  const startEditBio = () => {
    setBioDraft(bio);
    setEditingBio(true);
  };
  const saveBio = () => {
    setBio(bioDraft.trim());
    setEditingBio(false);
  };

  const handleShare = () => {
    setShareNotice(true);
    setTimeout(() => setShareNotice(false), 1600);
  };

  const defaultBio =
    inLibrary.length > 0
      ? `🎮 Currently playing: ${inLibrary.map((h) => h.name).join(", ")}`
      : "🎮 always respawning";

  return (
    <section className="pt-6">
      <div className="flex items-center gap-5">
        <span
          className={`shrink-0 flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${ME.color} font-display text-3xl text-white`}
        >
          {ME.initial}
        </span>
        <div className="flex-1 flex items-center justify-around text-center">
          <div>
            <p className="font-display text-lg leading-none">{images.length + clips.length}</p>
            <p className="text-xs text-stone-400 mt-1">Posts</p>
          </div>
          <div>
            <p className="font-display text-lg leading-none">128</p>
            <p className="text-xs text-stone-400 mt-1">Followers</p>
          </div>
          <div>
            <p className="font-display text-lg leading-none">96</p>
            <p className="text-xs text-stone-400 mt-1">Following</p>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-sm font-semibold text-stone-100">{ME.name}</p>
        {editingBio ? (
          <div className="flex items-center gap-2 mt-1.5">
            <input
              value={bioDraft}
              onChange={(e) => setBioDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && saveBio()}
              placeholder="Write a bio..."
              className="flex-1 bg-stone-800 text-xs text-stone-100 placeholder-stone-500 rounded-full px-3 py-1.5 outline-none focus:ring-2 focus:ring-orange-600"
              autoFocus
            />
            <button onClick={saveBio} className="text-xs font-medium text-orange-500 hover:text-orange-400 shrink-0">
              Save
            </button>
          </div>
        ) : (
          <p className="text-xs text-stone-400 mt-1">{bio || defaultBio}</p>
        )}
      </div>

      <div className="flex gap-2 mt-4 relative">
        <button
          onClick={startEditBio}
          className="flex-1 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 transition-colors text-sm font-medium text-stone-100"
        >
          Edit Profile
        </button>
        <button
          onClick={handleShare}
          className="flex-1 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 transition-colors text-sm font-medium text-stone-100"
        >
          Share Profile
        </button>
        {shareNotice && (
          <span className="absolute -top-8 right-0 text-xs bg-stone-800 border border-stone-700 text-stone-100 px-3 py-1 rounded-full">
            Link copied ✓
          </span>
        )}
      </div>

      <div className="flex mt-5 border-t border-b border-stone-800 -mx-4 px-4">
        <button
          onClick={() => setTab("posts")}
          className={`flex-1 flex items-center justify-center py-3 border-b-2 transition-colors ${
            tab === "posts" ? "border-orange-500 text-stone-100" : "border-transparent text-stone-500"
          }`}
          aria-label="Posts"
        >
          <Grid3x3 className="w-5 h-5" />
        </button>
        <button
          onClick={() => setTab("clips")}
          className={`flex-1 flex items-center justify-center py-3 border-b-2 transition-colors ${
            tab === "clips" ? "border-orange-500 text-stone-100" : "border-transparent text-stone-500"
          }`}
          aria-label="Clips"
        >
          <Clapperboard className="w-5 h-5" />
        </button>
        <button
          onClick={() => setTab("library")}
          className={`flex-1 flex items-center justify-center py-3 border-b-2 transition-colors ${
            tab === "library" ? "border-orange-500 text-stone-100" : "border-transparent text-stone-500"
          }`}
          aria-label="Library"
        >
          <Library className="w-5 h-5" />
        </button>
      </div>

      {tab === "posts" && (
        <div className="grid grid-cols-3 gap-0.5 -mx-4">
          <button
            onClick={() => imageInputRef.current?.click()}
            className="aspect-square flex flex-col items-center justify-center gap-1 bg-stone-900 border border-dashed border-stone-700 hover:border-orange-500 transition-colors"
          >
            <Plus className="w-6 h-6 text-stone-500" />
            <span className="text-xs text-stone-500">Add photo</span>
          </button>
          {images.map((img) => (
            <div key={img.id} className="relative aspect-square">
              <img src={img.url} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => removeImage(img.id)}
                className="absolute top-1 right-1 p-1 rounded-full bg-stone-950"
                aria-label="Remove photo"
              >
                <X className="w-3 h-3 text-white" />
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "clips" && (
        <div className="grid grid-cols-3 gap-0.5 -mx-4">
          <button
            onClick={() => clipInputRef.current?.click()}
            className="aspect-square flex flex-col items-center justify-center gap-1 bg-stone-900 border border-dashed border-stone-700 hover:border-orange-500 transition-colors"
          >
            <Plus className="w-6 h-6 text-stone-500" />
            <span className="text-xs text-stone-500">Add clip</span>
          </button>
          {clips.map((clip) => (
            <div key={clip.id} className="relative aspect-square bg-stone-900">
              <video src={clip.url} className="w-full h-full object-cover" controls muted playsInline />
              <button
                onClick={() => removeClip(clip.id)}
                className="absolute top-1 right-1 p-1 rounded-full bg-stone-950"
                aria-label="Remove clip"
              >
                <X className="w-3 h-3 text-white" />
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "library" && (
        <div className="py-4 space-y-6">
          <div>
            <h3 className="font-display text-sm tracking-widest text-stone-400 mb-3">CURRENTLY PLAYING</h3>
            {inLibrary.length === 0 ? (
              <p className="text-xs text-stone-500">Add a game below to start your library.</p>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {inLibrary.map((h) => (
                  <div
                    key={h.id}
                    className={`relative h-32 rounded-xl bg-gradient-to-b ${h.from} ${h.via} ${h.to} flex flex-col justify-end p-2.5 border border-stone-800`}
                  >
                    <button
                      onClick={() => removeFromLibrary(h.id)}
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-stone-950 hover:bg-stone-800 transition-colors"
                      aria-label={`Remove ${h.name} from library`}
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                    <span className="font-display text-sm leading-tight text-white">{h.name}</span>
                    <span className="text-xs text-stone-200 opacity-80">{h.sub}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="font-display text-sm tracking-widest text-stone-400 mb-3">ADD TO LIBRARY</h3>
            {notInLibrary.length === 0 ? (
              <p className="text-xs text-stone-500">You've added every game — nice.</p>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {notInLibrary.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => addToLibrary(h.id)}
                    className={`relative h-32 rounded-xl bg-gradient-to-b ${h.from} ${h.via} ${h.to} flex flex-col justify-end p-2.5 border border-stone-800 hover:border-orange-500 transition-colors opacity-70 hover:opacity-100 text-left`}
                  >
                    <span className="absolute top-1.5 right-1.5 p-1 rounded-full bg-stone-950">
                      <Plus className="w-3 h-3 text-white" />
                    </span>
                    <span className="font-display text-sm leading-tight text-white">{h.name}</span>
                    <span className="text-xs text-stone-200 opacity-80">{h.sub}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <input ref={imageInputRef} type="file" accept="image/*" multiple onChange={handleAddImages} className="hidden" />
      <input ref={clipInputRef} type="file" accept="video/*" multiple onChange={handleAddClips} className="hidden" />
    </section>
  );
}
