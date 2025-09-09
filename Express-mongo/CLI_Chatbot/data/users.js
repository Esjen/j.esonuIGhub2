const bcrypt = require("bcryptjs");

const users = [
  {
    id: 1,
    name: "John Esonu",
    role: "backend-dev",
    username: "john",
    password: bcrypt.hashSync("password123", 10) // hashed password
  },
  {
    id: 2,
    name: "Victor Ikpolo",
    role: "backend-dev",
    username: "victor",
    password: bcrypt.hashSync("secure456", 10)
  },
  {
    id: 3,
    name: "Random User",
    role: "frontend-dev",
    username: "random",
    password: bcrypt.hashSync("random789", 10)
  }
];

module.exports = users;
