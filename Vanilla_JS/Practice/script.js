console.log("Practice for JS");

let btn = document.getElementById("btn");

let chg = true;

function change() {
  if (chg) {
    document.getElementById("demo").innerHTML = "Hello JS!";
    chg = false;
  } else {
    document.getElementById("demo").innerHTML = "Test";
    chg = true;
  }
}

const jsonString = `[
  {"id": 101, "name": "Alice"},
  {"id": 102, "name": "Bob"},
  {"id": 101, "name": "Charlie"},
  {"id": 103, "name": "David"},
  {"id": 103, "name": "Eve"}
]`;

const users = JSON.parse(jsonString);

// 1. Group all users by their ID
const groupedById = users.reduce((acc, user) => {
  //   console.log(acc);
  console.log(user);
  acc[user.id] = acc[user.id] || [];
  acc[user.id].push(user);
  return acc;
}, {});

console.log(users[0].id);

console.log(groupedById);

// 2. Keep only the groups that have multiple users (flattened into one array)
const duplicateUsers = Object.values(groupedById)
  .filter((group) => group.length > 1)
  .flat();

console.log(duplicateUsers);
