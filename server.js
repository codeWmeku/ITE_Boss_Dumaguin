import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.get('/getInfo', async (req, res) => {
  res.json({
    name: "Mikko Dumaguin",
    course: "BSIT",
    yearLevel: "III",
    motto: "Striving for excellence in technology"
  });
});

app.get('/getAge', async (req, res) => {
  res.json({
    age: 21,
    yearLevel: "III",
    school: "Lorma Colleges"
  });
});


app.get('/getSkills', async (req, res) => {
  res.json({
    skills: ["Programming", "Web Development", "Problem Solving"],
    hobbies: ["Coding", "Gaming", "Learning new technologies"]
  });
});

app.get('/getBirthday', async (req, res) => {
  res.json({
    birthday: "December 02, 2004"
  });
});

app.get('/getFavoriteFoods', async (req, res) => {
  res.json({
    favoriteFoods: ["Chicken Curry", "Fried Rice", "Adobo"]
  });
});

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
