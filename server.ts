import express from "express";
const app = express();
const PORT = 3000;

type User = {
  id: number;
  name: string;
};

//Middleware
app.use(express.json());

//When someone visits our homepage ("/"), send "Welcome to our homepage!"
app.get("/", (req, res) => {
  res.send("Welcome to our restaurant!");
});

//Our second route - putting an item on the menu
app.get("/menu", (req, res) => {
  const menu = {
    restaurant: "My First Restaurant",
    categories: {
      appetizers: ["Chicken Wings", "Garlic Bread", "Mozzarella Sticks"],
      mains: ["Burger", "Pizza", "Salad"],
      desserts: ["Ice Cream", "Chocolate Cake", "Tiramisu"],
      drinks: ["Coffee", "Tea", "Soda", "Water"],
    },
    lastUpdated: new Date().toISOString().split("T")[0],
  };
  res.json(menu);
});

app.get("/users", (req, res) => {
  const users = [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Jane Smith" },
  ];
  res.status(200);
  res.json(users);
});

app.post("/users", (req, res) => {
  const newUser: User = req.body;
  console.log(newUser);
  res
    .status(201)
    .json({ message: "User added successfully!", user: newUser.name });
});

app.get("/greet", (req, res) => {
  res.send("Hello developer!");
});

app.post("/submit", (req, res) => {
  const user = req.body;
  res.send(`Hello ${user.name}! You are ${user.age} years old.`);
});

//start the server on port 3000
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
