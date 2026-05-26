const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('User DB interconnected'))
  .catch(err => console.error(err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model('User', userSchema);

// Insert Sample Users if Empty
const seedUsers = async () => {
  const count = await User.countDocuments();
  if (count === 0) {
    await User.insertMany([
      { name: "Adarsh Kakatkar", email: "adarsh@gmail.com" },
      { name: "Rohit Sharma", email: "rohit@gmail.com" },
      { name: "Priya Verma", email: "priya@gmail.com" }
    ]);
    console.log('Sample Users inserted');
  }
};
seedUsers();

app.post('/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/users', async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});
