const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/animal_rescue")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

const animalSchema = new mongoose.Schema({
    type: String,
    name: String,
    color: String,
    age: String,
    location: String,
    status: String,
    adoption: String,
    adoptedBy: String,
    medical: String,
    image: String
});

const Animal = mongoose.model("Animal", animalSchema);

// 📸 MULTER SETUP (IMPORTANT)
const storage = multer.diskStorage({
    destination: "frontend/uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + ".jpg");
    }
});

const upload = multer({ storage });

// LOGIN
app.post("/api/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "pyaar" && password === "1234") {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

// ✅ ADD ANIMAL (ONLY ONE ROUTE)
app.post("/api/add", upload.single("image"), async (req, res) => {
    const newAnimal = new Animal({
        ...req.body,
        image: req.file ? "uploads/" + req.file.filename : ""
    });

    await newAnimal.save();
    res.json({ message: "Saved ✅" });
});

// GET ANIMALS
app.get("/api/animals", async (req, res) => {
    const data = await Animal.find();
    res.json(data);
});

// UPDATE
app.put("/api/update/:id", async (req, res) => {
    await Animal.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Updated ✅" });
});

app.delete("/api/delete/:id", async (req, res) => {
    await Animal.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted ✅" });
});

// STATIC (KEEP LAST)
app.use(express.static("frontend"));

app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});

