// app.js
const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

// ================= VIEW ENGINE =================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ================= MIDDLEWARE =================
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= DATA FILE =================
// ⚡ Use activities2.json instead of activities.json
const dataPath = path.join(__dirname, "data", "activities2.json");

function readActivities() {
  if (fs.existsSync(dataPath)) {
    const raw = fs.readFileSync(dataPath, "utf8");
    if (raw.trim()) {
      try {
        const data = JSON.parse(raw);
        if (Array.isArray(data)) return data;
      } catch (err) {
        console.error("JSON error:", err);
      }
    }
  }
  return [];
}

// ================= ROUTES =================

// Landing Page
app.get("/", (req, res) => {
  res.render("home");
});

// About
app.get("/about", (req, res) => {
  res.render("about", { username: "Demo User" });
});

// ================= AI DEMO =================
const aiDemoRoutes = require("./routes/aiDemo");
app.use("/ai-demo", aiDemoRoutes);

// ================= USER DASHBOARD =================
app.get("/dashboard", (req, res) => {
  const activities = readActivities();
  res.render("dashboard", {
    username: "Demo User",
    activities,
  });
});

// ================= RECYCLER DASHBOARD =================
const dashboard2Routes = require("./routes/dashboard2");
app.use("/dashboard2", dashboard2Routes);

// ================= ADD WASTE =================
app.get("/add", (req, res) => {
  res.render("add", { success: false });
});

app.post("/add", (req, res) => {
  const { name, category, weight, address, pincode } = req.body;
  const activities = readActivities();

  // Generate new ID based on last entry
  const newId = activities.length > 0 ? activities[0].id + 1 : 1;

  const newActivity = {
    id: newId,
    name,
    category,
    weight: parseFloat(weight),
    address,
    pincode,
    status: "Pending",
    time: new Date().toISOString(),
  };

  activities.unshift(newActivity);
  fs.writeFileSync(dataPath, JSON.stringify(activities, null, 2));

  res.redirect("/dashboard?added=true");
});

// ================= SELL =================
app.get("/sell", (req, res) => {
  res.render("sell");
});

// ================= AUTH =================
const loginRouter = require("./routes/login");
const registerRouter = require("./routes/register");
app.use(loginRouter);
app.use(registerRouter);

// ================= SEARCH =================
const searchRouter = require("./routes/search");
app.use(searchRouter);

// ================= UPDATE STATUS =================
app.post("/update-status", (req, res) => {
  const { id } = req.body;
  let activities = readActivities();

  activities = activities.map(a =>
    a.id == id ? { ...a, status: "Accepted" } : a
  );

  fs.writeFileSync(dataPath, JSON.stringify(activities, null, 2));
  res.json({ success: true });
});

// ================= 404 =================
app.use((req, res) => {
  res.status(404).send("Page Not Found");
});

// ================= SERVER =================
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});