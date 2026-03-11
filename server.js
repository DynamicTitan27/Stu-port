const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());
app.use(express.static('public'));

mongoose.connect('mongodb://localhost:27017/UniversityDB');

const studentSchema = new mongoose.Schema({
  rollNumber: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  dob: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const Student = mongoose.model('Student', studentSchema);

app.post('/api/register', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({ message: 'Registered successfully' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.get('/api/students', async (req, res) => {
  const students = await Student.find({}, { password: 0 });
  res.json(students);
});

app.listen(3000, () => console.log('Server running on port 3000'));
