const userData = `[
    {
        "id": 1,
        "name": "Rahul Sharma",
        "email": "rahul@gmail.com",
        "city": "Bhopal"
    },
    {
        "id": 2,
        "name": "Aman Verma",
        "email": "aman@gmail.com",
        "city": "Indore"
    },
    {
        "id": 3,
        "name": "Rohit Patel",
        "email": "rohit@gmail.com",
        "city": "Delhi"
    },
    {
        "id": 4,
        "name": "Priya Singh",
        "email": "priya@gmail.com",
        "city": "Mumbai"
    }
]`;

const users = JSON.parse(userData);

let userContainer = document.getElementById("userContainer");

users.forEach(function(user) {

    let card = document.createElement("div");

    let heading = document.createElement("h2");
    heading.textContent = user.name;

    let email = document.createElement("p");
    email.textContent = user.email;

    let city = document.createElement("p");
    city.textContent = user.city;

    card.append(heading, email, city);

    userContainer.append(card);

});