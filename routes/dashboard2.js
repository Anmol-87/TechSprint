const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

// Use your existing activities.json and recyclers.json
const activitiesFile = path.join(__dirname, "../data/activities2.json");
const recyclersFile = path.join(__dirname, "../data/recyclers.json");

// Dashboard - GET
router.get("/", (req, res) => {
  const activitiesData = JSON.parse(fs.readFileSync(activitiesFile, "utf-8"));
  const recyclersData = JSON.parse(fs.readFileSync(recyclersFile, "utf-8"));

  const totalCollections = activitiesData.length;
  const pendingRequests = activitiesData.filter(
    (a) => a.status === "Pending"
  ).length;
  const wasteProcessed = activitiesData.reduce(
    (sum, a) => sum + parseFloat(a.weight),
    0
  );

  const recentActivities = activitiesData
    .sort((a, b) => new Date(b.time) - new Date(a.time))
    .slice(0, 10);

  // Get username from query string if redirected after registration
  const username = req.query.username || "Recycler";

  res.render("dashboard2", {
    username,
    activities: activitiesData,
    recyclers: recyclersData,
    recentActivities,
    stats: { totalCollections, pendingRequests, wasteProcessed },
  });
});

// Accept / Reject - POST
router.post("/activities/:id/response", (req, res) => {
  const { id } = req.params;
  const { response } = req.body;

  if (!response) {
    return res.status(400).json({ success: false, message: "No response provided" });
  }

  const activities = JSON.parse(fs.readFileSync(activitiesFile, "utf-8"));
  const index = activities.findIndex((a) => a.id == id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Activity not found" });
  }

  // Overwrite status
  activities[index].status = response;

  fs.writeFileSync(activitiesFile, JSON.stringify(activities, null, 2));

  res.json({ success: true, message: `Activity marked as ${response}` });
});

module.exports = router;