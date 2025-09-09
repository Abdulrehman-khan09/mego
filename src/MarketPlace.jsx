// MarketplaceApp.jsx
import React, { useState } from "react";
import {
  Search, MessageCircle, Star, MapPin, Bell, Gift, Trophy, User,
  Home, BarChart, Users, Headphones, X, Share2, CheckCircle, Trash2, Link, Plus, Bookmark
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";

const MarketplaceApp = () => {
  const [currentView, setCurrentView] = useState("home");
  const [darkMode, setDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState(null);

// ✅ Static product images (direct Google image URLs)
const sampleAds = [
  {
    id: 1,
    title: "iPhone 14 Pro Max",
    price: "Rs 250,000",
    location: "Islamabad",
    seller: "Ahmed Khan",
    rating: 4.8,
    img: "/iphone.jpeg",   // ✅ points to public/iphone.jpeg
  },
  {
    id: 2,
    title: "Honda Civic 2020",
    price: "Rs 4,500,000",
    location: "Karachi",
    seller: "Sarah Ali",
    rating: 4.5,
    img: "/civic.jpeg",
  },
  {
    id: 3,
    title: "MacBook Pro M2",
    price: "Rs 320,000",
    location: "Lahore",
    seller: "Bilal Ahmad",
    rating: 4.9,
    img: "/macbook.jpeg",
  },
  {
    id: 4,
    title: "Samsung Galaxy S23",
    price: "Rs 200,000",
    location: "Rawalpindi",
    seller: "Ali Raza",
    rating: 4.6,
    img: "/s23.jpeg",
  },
  {
    id: 5,
    title: "Mountain Bike - Hardtail",
    price: "Rs 35,000",
    location: "Abbottabad",
    seller: "Zeeshan",
    rating: 4.4,
    img: "/bike.jpeg",
  },
  {
    id: 6,
    title: "Dining Table (6 seater)",
    price: "Rs 48,000",
    location: "Multan",
    seller: "Kanwal",
    rating: 4.2,
    img: "/dining.jpeg",
  },
];


  // Mock dashboard charts + stats
  const dashboardData = [
    { day: "Mon", views: 120, chats: 30 },
    { day: "Tue", views: 150, chats: 45 },
    { day: "Wed", views: 200, chats: 60 },
    { day: "Thu", views: 180, chats: 55 },
    { day: "Fri", views: 220, chats: 70 },
    { day: "Sat", views: 260, chats: 85 },
    { day: "Sun", views: 300, chats: 95 },
  ];
  const pieData = [
    { name: "Conversions", value: 40 },
    { name: "Pending", value: 25 },
    { name: "Expired", value: 35 },
  ];
  const COLORS = ["#4CAF50", "#FF9800", "#F44336"];

  // Loyalty spin wheel prizes (mock)
  const prizes = [
    { label: "10 Points", value: 10 },
    { label: "5 Coins", value: 5 },
    { label: "25 Points", value: 25 },
    { label: "Voucher Rs 500", value: 500 },
    { label: "1 Free Boost", value: "boost" },
    { label: "50 Coins", value: 50 }
  ];

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setSpinResult(null);
    setTimeout(() => {
      const randomPrize = prizes[Math.floor(Math.random() * prizes.length)];
      setSpinResult(randomPrize);
      setSpinning(false);
    }, 2200);
  };

  // Sidebar items
  const navItems = [
    { id: "home", label: "Marketplace", icon: Home },
    { id: "dashboard", label: "My Dashboard", icon: BarChart },
    { id: "requests", label: "Requests", icon: MessageCircle },
    { id: "feed", label: "Neighborhood Feed", icon: Users },
    { id: "loyalty", label: "Loyalty Center", icon: Gift },
    { id: "post", label: "Post Ad", icon: Plus },
    { id: "saved", label: "Saved Ads", icon: Bookmark },
    { id: "support", label: "Support", icon: Headphones },
    { id: "spin", label: "Spin Wheel", icon: Trophy },
  ];

  // ---------- SUB-COMPONENTS ----------
  const Sidebar = () => (
    <aside className={`w-72 h-screen fixed top-0 left-0 border-r overflow-y-auto ${darkMode ? "bg-gray-900 text-white border-gray-700" : "bg-white border-gray-200"}`}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
            <User className="text-white w-6 h-6" />
          </div>
          <div>
            <p className="font-semibold leading-none">John Doe</p>
            <p className="text-xs text-gray-500">Intermediate Verified</p>
          </div>
        </div>

        <nav className="space-y-2">
          {navItems.map((it) => (
            <button
              key={it.id}
              onClick={() => setCurrentView(it.id)}
              className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg font-medium transition-colors ${
                currentView === it.id ? "bg-blue-500 text-white" : (darkMode ? "hover:bg-gray-800" : "hover:bg-gray-50")
              }`}
            >
              <it.icon className="w-5 h-5" />
              <span>{it.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-8">
          <h4 className="text-xs text-gray-500 uppercase mb-2">Account</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50">
              <p className="text-xs text-gray-600">Points</p>
              <p className="font-bold text-blue-700">1,250</p>
            </div>
            <div className="p-3 rounded-lg bg-green-50">
              <p className="text-xs text-gray-600">Coins</p>
              <p className="font-bold text-green-700">85</p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <button onClick={() => setDarkMode(!darkMode)} className="w-full py-2 rounded-lg bg-gray-100 hover:bg-gray-200">
            {darkMode ? "Light mode" : "Dark mode"}
          </button>
        </div>
      </div>
    </aside>
  );

  const Header = () => (
    <header className={`sticky top-0 z-20 flex items-center justify-between px-6 py-3 ${darkMode ? "bg-gray-900 border-b border-gray-800" : "bg-white border-b border-gray-200"}`}>
      <div className="flex-1 max-w-xl relative">
        <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
        <input
          className={`w-full pl-10 pr-12 py-2 rounded-lg shadow-sm border ${darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-gray-50 border-gray-200"} focus:ring-2 focus:ring-blue-500`}
          placeholder="Search products, cars, mobiles..."
        />
        <MapPin className="absolute right-3 top-3 text-gray-500 w-4 h-4" />
      </div>
      <div className="flex items-center gap-3">
        <button onClick={spinWheel} className="bg-yellow-400 text-yellow-900 px-4 py-2 rounded-lg">🎰 Spin</button>
        <button onClick={() => setShowNotifications(true)} className="relative p-2 rounded-lg hover:bg-gray-100">
          <Bell className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>
    </header>
  );

  // ---------- VIEWS ----------
  const HomeView = () => (
    <section className="p-6 grid lg:grid-cols-3 md:grid-cols-2 gap-6">
      {sampleAds.map(ad => (
        <article key={ad.id} className={`rounded-xl overflow-hidden shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
          <img src={ad.img} alt={ad.title} className="w-full h-48 object-cover" />
          <div className="p-4">
            <h3 className="font-semibold text-lg">{ad.title}</h3>
            <p className="text-green-600 font-bold mt-1">{ad.price}</p>
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{ad.location}</span>
              <span className="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500" />{ad.rating}</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">Seller: {ad.seller}</p>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg">Chat Now</button>
              <button className="p-2 border rounded-lg"><Share2 className="w-4 h-4" /></button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );

  const DashboardView = () => (
    <section className="p-6 space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-4 rounded-xl shadow bg-white">
          <p className="text-xs text-gray-500">Total Users</p>
          <p className="text-2xl font-bold mt-2">12,450</p>
          <p className="text-sm text-gray-400 mt-1">+4.2% last 7 days</p>
        </div>
        <div className="p-4 rounded-xl shadow bg-white">
          <p className="text-xs text-gray-500">Running Ads</p>
          <p className="text-2xl font-bold mt-2">2,350</p>
          <p className="text-sm text-gray-400 mt-1">Active sellers: 1,210</p>
        </div>
        <div className="p-4 rounded-xl shadow bg-white">
          <p className="text-xs text-gray-500">Daily Logins</p>
          <p className="text-2xl font-bold mt-2">980</p>
          <p className="text-sm text-gray-400 mt-1">Avg session: 8m</p>
        </div>
        <div className="p-4 rounded-xl shadow bg-white">
          <p className="text-xs text-gray-500">Conversion Rate</p>
          <p className="text-2xl font-bold mt-2">23%</p>
          <p className="text-sm text-gray-400 mt-1">Revenue: Rs 1.2M</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 rounded-xl shadow bg-white">
          <h4 className="font-semibold mb-3">Ad Performance</h4>
          <div style={{ width: "100%", height: 220 }}>
            <ResponsiveContainer>
              <LineChart data={dashboardData}>
                <XAxis dataKey="day" stroke="#999" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="views" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="chats" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-4 rounded-xl shadow bg-white">
          <h4 className="font-semibold mb-3">Conversions breakdown</h4>
          <div style={{ width: "100%", height: 220 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} innerRadius={40} outerRadius={80} dataKey="value" label>
                  {pieData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );

  const RequestsView = () => {
    const requests = [
      { id: 1, title: "Need Laptop under Rs 50,000", location: "Lahore", created: "2h ago" },
      { id: 2, title: "Looking for Honda City 2019", location: "Karachi", created: "6h ago" },
      { id: 3, title: "Need Double Bed (used)", location: "Islamabad", created: "1d ago" },
      { id: 4, title: "Wanted: Office Chair (ergonomic)", location: "Faisalabad", created: "3d ago" },
    ];
    return (
      <section className="p-6 grid lg:grid-cols-3 md:grid-cols-2 gap-6">
        {requests.map(r => (
          <div key={r.id} className="p-4 rounded-xl shadow bg-white">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold">{r.title}</h3>
                <p className="text-sm text-gray-500 mt-1">Location: {r.location}</p>
                <p className="text-xs text-gray-400 mt-1">{r.created}</p>
              </div>
              <div className="text-xs text-gray-400">Req #{r.id}</div>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg">Respond</button>
              <button className="flex-1 bg-yellow-400 text-white py-2 rounded-lg">Save</button>
              <button className="flex-1 bg-gray-100 py-2 rounded-lg">Ignore</button>
            </div>
          </div>
        ))}
      </section>
    );
  };

  const FeedView = () => {
  const feed = [
  {
    id: 1,
    title: "iPhone 14 Pro Max",
    price: "Rs 250,000",
    location: "Islamabad",
    seller: "Ahmed Khan",
    rating: 4.8,
    img: "/iphone.jpeg",   // ✅ points to public/iphone.jpeg
  },
  {
    id: 2,
    title: "Honda Civic 2020",
    price: "Rs 4,500,000",
    location: "Karachi",
    seller: "Sarah Ali",
    rating: 4.5,
    img: "/civic.jpeg",
  },
  {
    id: 3,
    title: "MacBook Pro M2",
    price: "Rs 320,000",
    location: "Lahore",
    seller: "Bilal Ahmad",
    rating: 4.9,
    img: "/macbook.jpeg",
  },
  {
    id: 4,
    title: "Samsung Galaxy S23",
    price: "Rs 200,000",
    location: "Rawalpindi",
    seller: "Ali Raza",
    rating: 4.6,
    img: "/s23.jpeg",
  },
  {
    id: 5,
    title: "Mountain Bike - Hardtail",
    price: "Rs 35,000",
    location: "Abbottabad",
    seller: "Zeeshan",
    rating: 4.4,
    img: "/bike.jpeg",
  },
  {
    id: 6,
    title: "Dining Table (6 seater)",
    price: "Rs 48,000",
    location: "Multan",
    seller: "Kanwal",
    rating: 4.2,
    img: "/dining.jpeg",
  },
];

    return (
      <section className="p-6 grid lg:grid-cols-3 md:grid-cols-2 gap-6">
        {feed.map(item => (
          <article key={item.id} className="rounded-xl shadow bg-white overflow-hidden">
            <img src={item.img} alt={item.title} className="w-full h-44 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-gray-400">{item.date}</span>
                <button className="bg-blue-600 text-white px-3 py-1 rounded-lg">View</button>
              </div>
            </div>
          </article>
        ))}
      </section>
    );
  };

  const LoyaltyView = () => {
    const tasks = [
      { id: 1, label: "Daily Login", reward: "+10 points", done: true },
      { id: 2, label: "Post Ad", reward: "+20 points", done: false },
      { id: 3, label: "Refer a friend", reward: "+50 points", done: false }
    ];
    return (
      <section className="p-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-4 rounded-xl shadow bg-white text-center">
          <h3 className="font-semibold mb-3">Spin the Wheel 🎰</h3>
          <div className={`mx-auto w-40 h-40 rounded-full border-8 border-blue-100 flex items-center justify-center ${spinning ? "animate-spin" : ""}`}>
            <Gift className="w-10 h-10 text-yellow-500" />
          </div>
          {spinResult && <p className="text-green-600 font-semibold mt-3">🎉 You won {String(spinResult.label)}!</p>}
          <button onClick={spinWheel} disabled={spinning} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50">
            {spinning ? "Spinning..." : "Spin Now"}
          </button>
        </div>

        <div className="p-4 rounded-xl shadow bg-white">
          <h3 className="font-semibold">Daily & Weekly Tasks</h3>
          <ul className="mt-3 space-y-2">
            {tasks.map(t => (
              <li key={t.id} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{t.label}</p>
                  <p className="text-sm text-gray-500">{t.reward}</p>
                </div>
                <div>{t.done ? <span className="text-green-600">Done</span> : <button className="bg-blue-100 px-3 py-1 rounded-lg text-sm">Do</button>}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-xl shadow bg-white">
          <h3 className="font-semibold">Referral & Wallet</h3>
          <p className="text-sm text-gray-500 mt-2">Referred Users: <strong>8</strong></p>
          <p className="text-sm text-gray-500">Total Coins: <strong>85</strong></p>
          <p className="text-sm text-gray-500">Points: <strong>1,250</strong></p>
          <div className="mt-3 flex gap-2">
            <button className="bg-blue-600 text-white px-3 py-1 rounded-lg flex items-center gap-2"><Link className="w-4 h-4" /> Share</button>
            <button className="bg-green-500 text-white px-3 py-1 rounded-lg">Redeem</button>
          </div>
        </div>
      </section>
    );
  };

  const PostAdView = () => {
    // local mock state for preview
    const [step, setStep] = useState(1);
    const [adData, setAdData] = useState({ title: "", price: "", category: "", description: "" });

    return (
      <section className="p-6">
        <div className="p-6 rounded-xl shadow bg-white">
          <h3 className="font-semibold mb-4">Post an Ad</h3>
          <div className="flex gap-4">
            <div className="w-2/3">
              {step === 1 && (
                <div>
                  <p className="text-sm text-gray-600 mb-2">Step 1: Upload photos</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="h-28 rounded-lg bg-gray-100 flex items-center justify-center">+ Upload</div>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg" onClick={() => setStep(2)}>Next</button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <p className="text-sm text-gray-600 mb-2">Step 2: Details</p>
                  <input className="w-full mb-2 p-2 border rounded-lg" placeholder="Title" value={adData.title} onChange={(e)=>setAdData({...adData, title:e.target.value})} />
                  <input className="w-full mb-2 p-2 border rounded-lg" placeholder="Price" value={adData.price} onChange={(e)=>setAdData({...adData, price:e.target.value})} />
                  <input className="w-full mb-2 p-2 border rounded-lg" placeholder="Category" value={adData.category} onChange={(e)=>setAdData({...adData, category:e.target.value})} />
                  <textarea className="w-full mb-2 p-2 border rounded-lg" placeholder="Description" rows="4" value={adData.description} onChange={(e)=>setAdData({...adData, description:e.target.value})} />
                  <div className="flex gap-2">
                    <button className="bg-gray-200 px-4 py-2 rounded-lg" onClick={() => setStep(1)}>Back</button>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg" onClick={() => setStep(3)}>Preview</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <p className="text-sm text-gray-600 mb-2">Step 3: Preview</p>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold">{adData.title || "[Title]"}</h4>
                    <p className="text-green-600 font-bold mt-1">{adData.price || "[Price]"}</p>
                    <p className="text-sm text-gray-500 mt-1">{adData.category || "[Category]"}</p>
                    <p className="text-sm text-gray-600 mt-2">{adData.description || "[Description]"}</p>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button className="bg-gray-200 px-4 py-2 rounded-lg" onClick={() => setStep(2)}>Back</button>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg">Post Ad</button>
                  </div>
                </div>
              )}
            </div>

            <aside className="w-1/3">
              <div className="p-4 rounded-xl shadow bg-gray-50">
                <p className="text-xs text-gray-500">Tips</p>
                <ul className="mt-2 text-sm text-gray-600 space-y-1">
                  <li>Use clear photos (3+)</li>
                  <li>Write a descriptive title</li>
                  <li>Set a realistic price</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    );
  };

  const SavedAdsView = () => (
    <section className="p-6 grid lg:grid-cols-3 md:grid-cols-2 gap-6">
      {sampleAds.map(ad => (
        <div key={ad.id} className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
          <img src={ad.img} alt={ad.title} className="w-full h-40 object-cover rounded-lg" />
          <h3 className="mt-2 font-semibold">{ad.title}</h3>
          <p className="text-green-600 font-bold">{ad.price}</p>
          <div className="flex gap-2 mt-3">
            <button className="flex-1 bg-red-500 text-white py-1 rounded-lg">Remove</button>
            <button className="flex-1 bg-blue-600 text-white py-1 rounded-lg">Boost</button>
            <button className="flex-1 bg-gray-200 py-1 rounded-lg">Share</button>
          </div>
        </div>
      ))}
    </section>
  );

  const SupportView = () => {
    const tickets = [
      { id: 1024, title: "Payment not processed", status: "Open", time: "2h ago" },
      { id: 1025, title: "Ad rejected by system", status: "Pending", time: "1d ago" },
      { id: 1026, title: "Profile verification delay", status: "Resolved", time: "3d ago" }
    ];
    const statusColor = (s) => {
      if (s === "Open") return "bg-red-100 text-red-700";
      if (s === "Pending") return "bg-yellow-100 text-yellow-700";
      return "bg-green-100 text-green-700";
    };
    return (
      <section className="p-6 grid lg:grid-cols-3 md:grid-cols-2 gap-6">
        {tickets.map(t => (
          <div key={t.id} className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold">{t.title}</h4>
                <p className="text-xs text-gray-400 mt-1">#{t.id} • {t.time}</p>
              </div>
              <span className={`px-2 py-1 rounded text-xs ${statusColor(t.status)}`}>{t.status}</span>
            </div>
            <p className="text-sm text-gray-500 mt-3">Short summary of the issue for quick context.</p>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2"><CheckCircle className="w-4 h-4" /> Resolve</button>
              <button className="bg-red-500 text-white px-3 py-2 rounded-lg flex items-center gap-2"><Trash2 className="w-4 h-4" /> Close</button>
            </div>
          </div>
        ))}
        <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
          <h4 className="font-semibold">Live Chat</h4>
          <p className="text-sm text-gray-500 mt-2">Open a session with a support agent to assist users in real-time.</p>
          <div className="mt-3">
            <div className="p-3 bg-gray-50 rounded-lg text-sm">Agent: Hello! How can I help?</div>
            <button className="mt-3 bg-blue-600 text-white px-3 py-1 rounded-lg">Open Chat</button>
          </div>
        </div>
      </section>
    );
  };

  const SpinWheelView = () => (
    <section className="p-6 flex flex-col items-center">
      <div className={`mx-auto w-60 h-60 rounded-full border-8 border-blue-100 flex items-center justify-center ${spinning ? "animate-spin" : ""}`}>
        <Gift className="w-16 h-16 text-yellow-500" />
      </div>
      {spinResult && <p className="text-green-600 font-semibold mt-4">🎉 You won {String(spinResult.label)}!</p>}
      <button onClick={spinWheel} disabled={spinning} className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg disabled:opacity-50">
        {spinning ? "Spinning..." : "Spin Now"}
      </button>
    </section>
  );

  // Notifications panel
  const NotificationsPanel = () => (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-40">
      <div className={`w-96 h-full p-4 ${darkMode ? "bg-gray-900 text-white" : "bg-white"}`}>
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">Notifications</h4>
          <button onClick={() => setShowNotifications(false)} className="p-2 rounded hover:bg-gray-100"><X /></button>
        </div>
        <div className="mt-4 space-y-3">
          <div className="p-3 rounded-lg bg-blue-50">New match found for iPhone 14 Pro</div>
          <div className="p-3 rounded-lg bg-green-50">+10 points for daily login</div>
          <div className="p-3 rounded-lg bg-yellow-50">Your ad expires in 2 days</div>
        </div>
      </div>
    </div>
  );

  // ---------- MAIN RENDER ----------
  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"} min-h-screen`}>
      <Sidebar />
      <div className="ml-72">
        <Header />
        <main className="max-w-7xl mx-auto px-6 py-6">
          {currentView === "home" && <HomeView />}
          {currentView === "dashboard" && <DashboardView />}
          {currentView === "requests" && <RequestsView />}
          {currentView === "feed" && <FeedView />}
          {currentView === "loyalty" && <LoyaltyView />}
          {currentView === "post" && <PostAdView />}
          {currentView === "saved" && <SavedAdsView />}
          {currentView === "support" && <SupportView />}
          {currentView === "spin" && <SpinWheelView />}

          <footer className="text-xs text-gray-400 mt-12">Demo UI • Mock data • Tailwind + Recharts</footer>
        </main>
      </div>

      {showNotifications && <NotificationsPanel />}
    </div>
  );
};

export default MarketplaceApp;
