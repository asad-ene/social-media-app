import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Heart, MessageSquare, Repeat2, Send } from "lucide-react";

export const HUBS = [
  { id: "ultrakill", name: "ULTRAKILL", sub: "Fraud Layer & beyond", from: "from-red-950", via: "via-red-800", to: "to-orange-600" },
  { id: "ds1", name: "DARK SOULS", sub: "Lordran awaits", from: "from-stone-900", via: "via-amber-900", to: "to-stone-700" },
  { id: "ds2", name: "DARK SOULS II", sub: "Drangleic calls", from: "from-stone-900", via: "via-amber-950", to: "to-stone-800" },
  { id: "ds3", name: "DARK SOULS III", sub: "Lothric burns", from: "from-stone-950", via: "via-orange-950", to: "to-stone-800" },
  { id: "doom", name: "DOOM", sub: "Rip and tear", from: "from-neutral-950", via: "via-red-800", to: "to-lime-500" },
  { id: "elden-ring", name: "ELDEN RING", sub: "The Lands Between", from: "from-neutral-950", via: "via-yellow-900", to: "to-amber-500" },
  { id: "gta6", name: "GTA 6", sub: "Welcome to Leonida", from: "from-purple-950", via: "via-pink-700", to: "to-orange-400" },
  { id: "rdr2", name: "RED DEAD 2", sub: "Van der Linde gang rides", from: "from-amber-950", via: "via-red-900", to: "to-stone-700" },
];

// The regulars who hang out in every hub's discussion feed.
const PEOPLE = {
  jack: { name: "Jack", handle: "@jackplays", initial: "J", color: "from-orange-600 to-red-700" },
  michael: { name: "Michael", handle: "@michaelrq", initial: "M", color: "from-sky-600 to-blue-800" },
  nicole: { name: "Nicole", handle: "@nicole.exe", initial: "N", color: "from-violet-600 to-fuchsia-700" },
  tsuki: { name: "Tsuki", handle: "@tsukiplays", initial: "T", color: "from-emerald-600 to-teal-700" },
  me: { name: "you", handle: "@you", initial: "Y", color: "from-orange-600 to-red-700" },
};

let uid = 1000;
const post = (author, text, time, likes, replies, reposts) => ({
  id: uid++,
  author,
  text,
  time,
  likes,
  replies,
  reposts,
});

// Preset discussion threads, one per hub, oldest post first.
const DISCUSSIONS = {
  ultrakill: [
    post("nicole", "hot take: Ultrakill's movement tech (slide-hop into a parry into a rocket-ride) is some of the best FPS design of the decade. change my mind", "2d", 41, 6, 9),
    post("michael", "me: I'll just S-rank this level. also me, 45 minutes later, still stuck on a P-rank because I keep drowning in my own rockets", "1d", 19, 2, 1),
    post("jack", "FRAUD LAYER JUST DROPPED AND IM NOT OKAY. the V2 fight had me screaming into my headset 🔥🔥", "5h", 27, 4, 5),
    post("tsuki", "did the whole layer using only the knuckleblaster. no I will not be taking questions", "2h", 33, 5, 2),
    post("jack", "@Tsuki you're actually unwell for that 💀 respect though", "18m", 6, 0, 0),
  ],
  ds1: [
    post("nicole", "unpopular opinion but Anor Londo is still the best level design in the whole series, the vertical geometry alone", "2d", 30, 3, 4),
    post("michael", "'YOU DIED' for the 40th time tonight. Taurus Demon can persist", "1d", 15, 2, 0),
    post("tsuki", "got invaded at Sen's Fortress and somehow won. adrenaline still hasn't left my body", "16h", 24, 3, 1),
    post("jack", "bro I finally beat Ornstein and Smough solo, NO SUMMONS. I am built different (I am not, it took 30 tries)", "3h", 22, 4, 2),
    post("nicole", "@Jack the fact you kept the pendant the whole game is sending me", "32m", 8, 1, 0),
  ],
  ds2: [
    post("nicole", "the DLCs (Sunken King especially) are genuinely some of From's best level design, people sleep on this game way too hard", "2d", 26, 3, 3),
    post("michael", "controversial but I actually love DS2's poise system and enemy density. fight me in the comments", "1d", 14, 5, 0),
    post("jack", "Fume Knight almost made me throw my controller through the wall but the fight is SO good", "10h", 19, 2, 1),
    post("tsuki", "adaptability. that's the whole post.", "4h", 28, 6, 2),
    post("michael", "@Tsuki the stat that made me rage quit before I even understood what it did", "25m", 9, 0, 0),
  ],
  ds3: [
    post("nicole", "Ringed City closing out the whole series lore is such a perfect send-off, the Slave Knight Gael fight had me emotional", "2d", 24, 2, 3),
    post("michael", "Pontiff Sulyvahn's clone spam should be illegal in several countries", "1d", 17, 3, 0),
    post("tsuki", "did a str/faith build just to hit people with lightning and a big hammer. 10/10 no notes", "9h", 21, 2, 2),
    post("jack", "Sister Friede is the single hardest boss From has ever made and I will die on this hill", "3h", 20, 5, 1),
    post("jack", "@Tsuki the chad build", "20m", 5, 0, 0),
  ],
  doom: [
    post("nicole", "the way this game punishes camping and rewards constant aggression is honestly genius encounter design", "2d", 23, 2, 2),
    post("michael", "the chainsaw fuel management causes me genuine anxiety and I love that for me", "1d", 16, 1, 0),
    post("tsuki", "nightmare difficulty speedrun attempt #47. the cyberdemon said no", "11h", 20, 3, 1),
    post("jack", "glory kill into a shotgun blast into another glory kill LETS GOOOO, this soundtrack goes so hard", "4h", 25, 3, 4),
    post("michael", "@Nicole this game turned me into a person who runs TOWARD the demons which feels wrong but also right", "30m", 7, 0, 0),
  ],
  "elden-ring": [
    post("nicole", "Malenia's waterfowl dance is a genuinely fair fight once you learn the timing. I said what I said", "2d", 22, 4, 1),
    post("michael", "spent 3 hours in the character creator and my build still can't beat Radahn. worth it", "1d", 18, 2, 0),
    post("jack", "co-oped the whole Shadow of the Erdtree DLC with @Tsuki, we died approximately 900 times and I've never had more fun", "10h", 26, 3, 2),
    post("tsuki", "@Jack 900 is generous lol. Messmer's snakes still haunt me", "6h", 17, 1, 0),
    post("jack", "the Lands Between is just built different, every hill has a secret boss fighting a horse", "22m", 10, 1, 1),
  ],
  gta6: [
    post("nicole", "the dual protagonist setup (Lucia and Jason) feels like a real evolution from GTA5's format, curious how the heist structure will work", "2d", 20, 3, 2),
    post("tsuki", "Rockstar could delay this until 2030 and I would still preorder in year one", "1d", 24, 2, 3),
    post("jack", "bro I don't care about the wait anymore just take my money whenever it's ready 😭", "14h", 19, 2, 1),
    post("michael", "watched the trailer again for the 200th time. Leonida looks unreal, the water rendering alone", "5h", 21, 1, 2),
    post("michael", "@Nicole you always find the one actually smart thing to say in a thread full of us just yelling", "28m", 6, 0, 0),
  ],
  rdr2: [
    post("nicole", "Arthur Morgan's character arc is genuinely one of the best in any game, the honor system actually reshapes the ending", "2d", 29, 3, 3),
    post("tsuki", "brushed my horse, apologized to a stranger, fed a raccoon. 0% main story progress today and I regret nothing", "1d", 32, 4, 2),
    post("jack", "chapter 6 wrecked me emotionally and I need everyone to know that", "12h", 23, 3, 1),
    post("michael", "died to a bear while trying to skin a deer I already killed. the circle of life got me", "4h", 18, 2, 1),
    post("jack", "@Michael this is why we can't have nice things in camp", "26m", 7, 0, 0),
  ],
};

// Short reactions the hub can post back with once someone joins the thread.
const QUICK_REACTIONS = [
  "fr fr 🔥",
  "no cap, same",
  "the way I felt this",
  "LETS GOOO",
  "real one for this take",
  "lmaooo accurate",
  "based take ngl",
  "this is the content I'm here for",
  "wait this is so true",
  "screenshotting this",
];

function PostRow({ postData, liked, onLike }) {
  const person = PEOPLE[postData.author] ?? PEOPLE.me;
  return (
    <div className="flex gap-3 px-4 py-3">
      <span
        className={`shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br ${person.color} font-display text-sm text-white`}
      >
        {person.initial}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-sm font-semibold text-stone-100">{person.name}</span>
          <span className="text-xs text-stone-500">{person.handle}</span>
          <span className="text-xs text-stone-600">· {postData.time}</span>
        </div>
        <p className="text-sm text-stone-200 mt-0.5 break-words">{postData.text}</p>
        <div className="flex items-center gap-5 mt-2 text-stone-500">
          <span className="flex items-center gap-1 text-xs">
            <MessageSquare className="w-3.5 h-3.5" />
            {postData.replies}
          </span>
          <span className="flex items-center gap-1 text-xs">
            <Repeat2 className="w-3.5 h-3.5" />
            {postData.reposts}
          </span>
          <button onClick={onLike} className="flex items-center gap-1 text-xs" aria-label="Like post">
            <Heart className={`w-3.5 h-3.5 transition-colors ${liked ? "fill-red-600 text-red-600" : ""}`} />
            {postData.likes + (liked ? 1 : 0)}
          </button>
        </div>
      </div>
    </div>
  );
}

function TypingRow() {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <span className="shrink-0 w-9 h-9 rounded-full bg-stone-700" />
      <span className="bg-stone-800 px-3 py-2.5 rounded-2xl rounded-bl-sm inline-flex gap-1 items-center">
        <span className="w-1.5 h-1.5 rounded-full bg-stone-400 typing-dot" style={{ animationDelay: "0ms" }} />
        <span className="w-1.5 h-1.5 rounded-full bg-stone-400 typing-dot" style={{ animationDelay: "200ms" }} />
        <span className="w-1.5 h-1.5 rounded-full bg-stone-400 typing-dot" style={{ animationDelay: "400ms" }} />
      </span>
    </div>
  );
}

export default function GameHubs() {
  const [openHub, setOpenHub] = useState(null);
  const [extra, setExtra] = useState({});
  const [liked, setLiked] = useState({});
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const feedRef = useRef(null);

  const hub = HUBS.find((h) => h.id === openHub);
  const feed = openHub ? [...(DISCUSSIONS[openHub] || []), ...(extra[openHub] || [])] : [];

  const toggleLike = (id) => setLiked((prev) => ({ ...prev, [id]: !prev[id] }));

  const openHubById = (id) => setOpenHub(id);
  const closeHub = () => {
    setOpenHub(null);
    setDraft("");
  };

  const submitPost = () => {
    if (!draft.trim() || !openHub) return;
    const hubId = openHub;
    const mine = post("me", draft.trim(), "now", 0, 0, 0);
    setExtra((prev) => ({ ...prev, [hubId]: [...(prev[hubId] || []), mine] }));
    setDraft("");
    setPending(true);

    const ids = Object.keys(PEOPLE).filter((id) => id !== "me");
    const replierId = ids[Math.floor(Math.random() * ids.length)];
    const line = QUICK_REACTIONS[Math.floor(Math.random() * QUICK_REACTIONS.length)];
    setTimeout(() => {
      setExtra((prev) => ({
        ...prev,
        [hubId]: [...(prev[hubId] || []), post(replierId, line, "now", Math.floor(Math.random() * 30) + 3, 0, 0)],
      }));
      setPending(false);
    }, 1000 + Math.random() * 900);
  };

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [openHub, feed.length, pending]);

  return (
    <section className="pt-5 pb-2">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&display=swap');
        .font-display { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.04em; }
        @keyframes typingBlink { 0%, 80%, 100% { opacity: 0.2; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-2px); } }
        .typing-dot { animation: typingBlink 1.2s infinite; }
      `}</style>

      <h2 className="font-display text-sm tracking-widest text-stone-400 mb-3">GAME HUBS</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {HUBS.map((h) => (
          <button
            key={h.id}
            onClick={() => openHubById(h.id)}
            className={`shrink-0 w-28 h-36 rounded-xl bg-gradient-to-b ${h.from} ${h.via} ${h.to} flex flex-col justify-end p-3 border border-stone-800 hover:border-orange-500 transition-colors text-left`}
          >
            <span className="font-display text-base leading-tight text-white">{h.name}</span>
            <span className="text-xs text-stone-200 opacity-80">{h.sub}</span>
          </button>
        ))}
      </div>

      {hub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/90 sm:p-8" onClick={closeHub}>
          <div
            className="flex flex-col w-full h-full sm:h-5/6 sm:max-w-md bg-stone-950 sm:border sm:border-stone-800 sm:rounded-3xl overflow-hidden sm:shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`relative shrink-0 px-4 pt-4 pb-5 bg-gradient-to-br ${hub.from} ${hub.via} ${hub.to}`}>
              <button onClick={closeHub} className="text-white/80 hover:text-white" aria-label="Back to hubs">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <p className="font-display text-2xl text-white mt-2 leading-none">{hub.name}</p>
              <p className="text-xs text-white/70 mt-1">
                {hub.sub} · {feed.length} posts
              </p>
            </div>

            <div ref={feedRef} className="flex-1 overflow-y-auto divide-y divide-stone-800">
              {feed.map((p) => (
                <PostRow key={p.id} postData={p} liked={!!liked[p.id]} onLike={() => toggleLike(p.id)} />
              ))}
              {pending && <TypingRow />}
            </div>

            <div className="flex items-center gap-2 px-3 py-3 border-t border-stone-800 bg-stone-900 shrink-0">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitPost()}
                placeholder={`Post in ${hub.name}...`}
                className="flex-1 bg-stone-800 text-sm text-stone-100 placeholder-stone-500 rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-orange-600"
              />
              <button
                onClick={submitPost}
                className="p-2 rounded-full bg-orange-600 hover:bg-orange-500 transition-colors shrink-0"
                aria-label="Post message"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
