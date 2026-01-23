const express = require("express");

const app = express();

app.use(express.json());

let notes = [];

app.post("/notes", (req, res) => {
  notes.push(req.body);
  res.send("Notes created");
  console.log(notes);
});

app.get("/notes", (req, res) => {
  res.send(notes);
});

app.delete("/notes/:index", (req, res) => {
  const index = req.params.index;
  delete notes[index];
  res.send("Note deleted successfully");
});

app.patch("/notes/:index",(req,res)=>{
    const index = req.params.index;
    notes[index].description = req.body.description;

    res.send("Description Updated")
})

app.listen(3000, () => {
  console.log("Server is running on PORT 3000");
});
