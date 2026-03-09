const express = require("express");
const { sequelize, Track } = require("./database/setup");

const app = express();
app.use(express.json());

const PORT = 3000;

/* GET ALL TRACKS */

app.get("/api/tracks", async (req, res) => {
  try {
    const tracks = await Track.findAll();
    res.json(tracks);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

/* GET TRACK BY ID */

app.get("/api/tracks/:id", async (req, res) => {
  try {
    const track = await Track.findByPk(req.params.id);

    if (!track) {
      return res.status(404).json({ error: "Track not found" });
    }

    res.json(track);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

/* CREATE TRACK */

app.post("/api/tracks", async (req, res) => {

  const { songTitle, artistName, albumName, genre, duration, releaseYear } = req.body;

  if (!songTitle || !artistName || !albumName || !genre) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const newTrack = await Track.create({
      songTitle,
      artistName,
      albumName,
      genre,
      duration,
      releaseYear
    });

    res.status(201).json(newTrack);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

/* UPDATE TRACK */

app.put("/api/tracks/:id", async (req, res) => {

  try {
    const updated = await Track.update(req.body, {
      where: { trackId: req.params.id }
    });

    if (updated[0] === 0) {
      return res.status(404).json({ error: "Track not found" });
    }

    res.json({ message: "Track updated" });

  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

/* DELETE TRACK */

app.delete("/api/tracks/:id", async (req, res) => {

  try {
    const deleted = await Track.destroy({
      where: { trackId: req.params.id }
    });

    if (!deleted) {
      return res.status(404).json({ error: "Track not found" });
    }

    res.json({ message: "Track deleted" });

  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});