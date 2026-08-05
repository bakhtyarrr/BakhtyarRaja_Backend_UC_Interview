const express = require("express");
const app = express();
const PORT = 8000;

async function getData() {
  const url1 = "https://api.tvmaze.com/singlesearch/shows?q=breaking%20bad";

  try {
    const response = await fetch(url1);
    if (!response.ok) {
      throw new Error(`Response Status: ${response.status}`);
    }

    const result = await response.json();
    //console.log(result);

    app.get("/show-details", (req, res) => {
      return res.json(result);
    });

    const fetched_id = result.id;
    const url2 = `https://api.tvmaze.com/shows/${fetched_id}/episodes`;
    //console.log(fetched_id);

    const response2 = await fetch(url2);
    if (!response2.ok) {
      throw new Error(`Response Status: ${response.status}`);
    }

    const result2 = await response2.json();
    //console.log(result2);
    app.get("/episodes", (req, res) => {
      return res.json(result2);
    });

    app.get("/episodes/:name", (req, res) => {
      const episode = req.params.name;
      const specificEpisode = result2.find(
        (specificEpisode) => specificEpisode.name === episode,
      );
      if (!specificEpisode)
        res.status(404).json({ error: "Episode not found" });
      else res.json(specificEpisode);
    });

    app.get("/", (req, res) => {
      return res.status(404).send({ msg: "Use /show-details or /episodes" });
    });
  } catch (error) {
    console.error(error.message);
  }
}

getData();

app.listen(PORT, () => {
  console.log("server started");
});
