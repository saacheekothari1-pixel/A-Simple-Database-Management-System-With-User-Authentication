const mongoose = require("mongoose");

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/animalDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const animalSchema = new mongoose.Schema({
    name: String,
    status: String,
    date: {
        type: Date,
        default: Date.now
    }
});

// Model
const Animal = mongoose.model("Animal", animalSchema);

module.exports = Animal;