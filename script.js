const input = document.getElementById("userId");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", async function() {

    const id = input.value;

    if (id.trim() === "") {
        result.textContent = "Enter a User ID";
        return;
    }

    result.textContent = "Loading...";

    try {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/users/${id}`
        );

        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();

        result.textContent = "";

        const name = document.createElement("h2");
        name.textContent = data.name;

        const email = document.createElement("p");
        email.textContent = data.email;

        const city = document.createElement("p");
        city.textContent = data.address?.city ?? "Unknown";

        result.appendChild(name);
        result.appendChild(email);
        result.appendChild(city);

    } catch (error) {
        result.textContent = error.message;
    }
});