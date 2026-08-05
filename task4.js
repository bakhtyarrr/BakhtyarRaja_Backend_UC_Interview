const express = require("express");
const { Int32 } = require("mongodb");
const mongoose = require("mongoose");
//const { useSyncExternalStore } = require("react");

const app = express();
const PORT = 8000;

mongoose
  .connect("mongodb://127.0.0.1:27017/task3")
  .then(() => console.log("MongoDb Connected"))
  .catch((err) => console.log("Mongo Error", err));

const episodeSchema = new mongoose.Schema({
  id: {
    type: String,
  },
  name: {
    type: String,
  },
  season: {
    type: String,
  },
  number: {
    type: String,
  },
  airdate: {
    type: Date,
  },
  summary: {
    type: String,
  },
});

const Eps = mongoose.model("Eps", episodeSchema);

async function getData() {
  const url1 = "https://api.tvmaze.com/singlesearch/shows?q=breaking%20bad";
  const response = await fetch(url1);
  const result = await response.json();
  const fetched_id = result.id;
  const url2 = `https://api.tvmaze.com/shows/${fetched_id}/episodes`;
  const response_episodes = await fetch(url2);
  const result_episodes = await response_episodes.json();
  await Eps.deleteMany({});
  await Eps.insertMany(result_episodes, { ordered: false });
  console.log("Seeded from API successfully");

  app.get("/api/episodes", async (req, res) => {
    const allEps = await Eps.find({});
    res.status(200).json(allEps);
  });

  app.get("/api/episodes/:id", (req, res) => {
    const id = Number(req.params.id);
    const episode = result_episodes.find((episode) => episode.id === id);
    if (!episode) return res.status(404).json({ error: "episode not found" });
    return res.json(episode);
  });

  app.use(express.urlencoded({ extended: true }));
  app.post("/api/episodes", async (req, res) => {
    const body = req.body;
    try {
      const newEpisode = new Eps({
        id: body.id,
        name: body.name,
        season: body.season,
        number: body.number,
        airdate: body.airdate,
        summary: body.summary,
      });
      await newEpisode.save();
      res.send("success");
    } catch (err) {
      res.send("error");
    }
  });

  app.patch("/api/episodes/:id", async (req, res) => {
    const episodeId = req.params.id;
    await Eps.findByIdAndUpdate(episodeId, {
      summary: "A chemistry teacher's life changes forever",
    });
    return res.status(200).json({ status: "success" });
  });

  //return response_episodes.season;
  app.delete("/api/episodes/:id", async (req, res) => {
    const episodeId = req.params.id;
    await Eps.deleteOne({ id: episodeId });
    res.status(200).send("deleted");
  });

  app.put("/api/episodes/:id", async (req, res) => {
    const episodeId = req.params.id;
    const finder = { _id: episodeId };
    //const filter = { _id: episodeId };
    await Eps.replaceOne(finder, {
      id: 1,
      name: "Pilot",
      season: 1,
      number: 1,
      summary: 1,
    });
    return res.send("Done");
  });
}

getData();

app.listen(PORT, () => console.log("Server Started"));
