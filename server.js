const express = require("express");

const app = express();

app.use(express.json());

// CORS
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

// Sample Data
let messes = [
  {
    id: 1,
    name: "North Mess",
    rating: 4.2,
  },
  {
    id: 2,
    name: "South Mess",
    rating: 4.5,
  },
];

// Health Route
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

// GET All Messes
app.get("/messes", (req, res) => {
  res.status(200).json(messes);
});

// GET Single Mess
app.get("/messes/:id", (req, res) => {
  const messId = parseInt(req.params.id);

  const mess = messes.find((m) => m.id === messId);

  if (mess) {
    res.status(200).json(mess);
  } else {
    res.status(404).json({
      message: "Mess not found",
    });
  }
});

// CREATE New Mess
app.post("/messes", (req, res) => {
  const newMess = {
    id: messes.length + 1,
    name: req.body.name,
    rating: req.body.rating,
  };

  messes.push(newMess);

  res.status(201).json({
    message: "Mess created successfully",
    mess: newMess,
  });
});

// UPDATE Mess
app.put("/messes/:id", (req, res) => {
  const messId = parseInt(req.params.id);

  const mess = messes.find((m) => m.id === messId);

  if (!mess) {
    return res.status(404).json({
      message: "Mess not found",
    });
  }

  mess.name = req.body.name;
  mess.rating = req.body.rating;

  res.status(200).json({
    message: "Mess updated successfully",
    mess,
  });
});

// DELETE Mess
app.delete("/messes/:id", (req, res) => {
  const messId = parseInt(req.params.id);

  const index = messes.findIndex((m) => m.id === messId);

  if (index === -1) {
    return res.status(404).json({
      message: "Mess not found",
    });
  }

  const deletedMess = messes[index];

  messes.splice(index, 1);

  res.status(200).json({
    message: "Mess deleted successfully",
    deletedMess,
  });
});

// Invalid Route
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

// Start Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
