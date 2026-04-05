const API = "http://localhost:5000/api";

let globalData = [];

// LOGIN
async function login() {
    let username = document.getElementById("user").value;
    let password = document.getElementById("pass").value;

    const res = await fetch(API + "/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (data.success) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "database.html";
    } else {
        alert("Invalid login");
    }
}
function checkAuth() {
    let isLoggedIn = localStorage.getItem("loggedIn");

    if (!isLoggedIn) {
        alert("Please login first!");
        window.location.href = "login.html";
    }
}

// ADD ANIMAL
async function addAnimal() {
    let file = document.getElementById("image").files[0];

    let type = document.getElementById("type").value;
    let name = document.getElementById("name").value;
    let color = document.getElementById("color").value;
    let age = document.getElementById("age").value;
    let location = document.getElementById("location").value;
    let status = document.getElementById("status").value;
    let adoption = document.getElementById("adoption").value;
    let adoptedBy = document.getElementById("adoptedBy").value;
    let medical = document.getElementById("medical").value;

    let formData = new FormData();

    formData.append("image", file);
    formData.append("type", type);
    formData.append("name", name);
    formData.append("color", color);
    formData.append("age", age);
    formData.append("location", location);
    formData.append("status", status);
    formData.append("adoption", adoption);
    formData.append("adoptedBy", adoptedBy);
    formData.append("medical", medical);

    await fetch(API + "/add", {
        method: "POST",
        body: formData
    });

    alert("Animal Added ✅");
}

// LOAD DATA
async function loadData() {
    const res = await fetch(API + "/animals");
    const data = await res.json();

    globalData = data;
    displayData(data);
}

// DISPLAY DATA (ONLY ONE VERSION)
function displayData(data) {
    let rows = "";
    data.forEach((item, i) => {
        rows += `<tr>
            <td>${i+1}</td>
            <td>${item.type}</td>
            <td>${item.name}</td>
            <td><img src="${item.image || ''}" width="50"/></td>
            <td>${item.color}</td>
            <td>${item.age}</td>
            <td>${item.location}</td>
            <td>${item.status}</td>
            <td>${item.adoption}</td>
            <td>${item.adoptedBy}</td>
            <td>${item.medical}</td>
            <td>
                <button onclick="editAnimal('${item._id}')">Edit</button>
                <button onclick="deleteAnimal('${item._id}')">Delete</button>
            </td>
        </tr>`;
    });

    document.getElementById("data").innerHTML = rows;
}

// ✅ EDIT (MONGODB VERSION)
async function editAnimal(id) {
    let animal = globalData.find(a => a._id === id);

    let newStatus = prompt("Condition Status:", animal.status);

    if (newStatus) animal.status = newStatus;

    await fetch(API + "/update/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(animal)
    });

    loadData();
}

// ✅ DELETE (SAVES TO BACKEND)
async function deleteAnimal(index) {
    globalData.splice(index, 1);

    await fetch(API + "/update/" + index, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({})
    });

    loadData();
}

// SEARCH
function searchAnimal() {
    let query = document.getElementById("search").value.toLowerCase();

    let filtered = globalData.filter(a =>
        a.name.toLowerCase().includes(query)
    );

    displayData(filtered);
}
function filterAdopted() {
    let filtered = globalData.filter(a =>
        a.adoption && a.adoption.toLowerCase() === "yes"
    );
    displayData(filtered);
}
// LOGOUT
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}