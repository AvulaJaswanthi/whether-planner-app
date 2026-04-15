// 🌦️ Get Weather + Forecast
async function getWeather() {
    let city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city!");
        return;
    }

    saveSearch(city);

    let apiKey = "9b92abde0c4d8d5d336e72e781eb4108";
    let url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);
        let data = await response.json();

        if (data.cod != 200) {
            document.getElementById("weatherResult").innerHTML = "❌ City not found";
            return;
        }

        let output = `<h3>🌍 5-Day Forecast for ${city}</h3>`;

        let bestDay = "";
        let bestTemp = 100;

        for (let i = 0; i < data.list.length; i += 8) {
            let d = data.list[i];

            let date = d.dt_txt.split(" ")[0];
            let temp = d.main.temp;
            let weather = d.weather[0].main;

            let icon = "";
            if (weather === "Rain") icon = "🌧️";
            else if (weather === "Clear") icon = "☀️";
            else if (weather === "Clouds") icon = "☁️";
            else icon = "🌤️";

            let suggestion = "";

            if (weather === "Rain") {
                suggestion = "❌ Avoid (Rain)";
            } else if (temp > 35) {
                suggestion = "⚠️ Too Hot";
            } else {
                suggestion = "✅ Good for Travel";

                if (temp < bestTemp) {
                    bestTemp = temp;
                    bestDay = date;
                }
            }

            output += `
            <div class="card">
                📅 ${date} <br>
                🌡 ${temp}°C <br>
                ${icon} ${weather} <br>
                <b>${suggestion}</b>
            </div>
            `;
        }

        output += `<div class="best-day">🏆 Best Day: ${bestDay}</div>`;

        output += `
        <iframe width="100%" height="200"
        style="border-radius:10px; margin-top:10px;"
        src="https://maps.google.com/maps?q=${city}&output=embed">
        </iframe>
        `;

        document.getElementById("weatherResult").innerHTML = output;

        showHistory(); // ✅ only history here

    } catch (error) {
        document.getElementById("weatherResult").innerHTML = "⚠️ Error fetching data";
    }
}


// 💾 Save Trip
function saveTrip() {
    let city = document.getElementById("city").value;

    if (city === "") {
        alert("Enter a city first!");
        return;
    }

    let trips = JSON.parse(localStorage.getItem("trips")) || [];

    // ✅ prevent duplicates
    if (!trips.includes(city)) {
        trips.push(city);
    } else {
        alert("Trip already saved ⚠️");
        return;
    }

    localStorage.setItem("trips", JSON.stringify(trips));

    alert("Trip Saved ✅");

    loadTrips(); // ✅ instant update
}


// 📂 Load Saved Trips
function loadTrips() {
    let trips = JSON.parse(localStorage.getItem("trips")) || [];

    let output = "<h3>💾 Saved Trips</h3>";

    if (trips.length === 0) {
        output += "<p>No trips saved</p>";
    }

    trips.forEach((t, index) => {
        output += `
        <div class="card">
            📍 ${t}
            <button onclick="editTrip(${index})">✏️</button>
            <button onclick="deleteTrip(${index})">❌</button>
        </div>
        `;
    });

    document.getElementById("savedTrips").innerHTML = output; // ✅ FIXED
}


// 🔍 Save Search History
function saveSearch(city) {
    let history = JSON.parse(localStorage.getItem("history")) || [];

    if (!history.includes(city)) {
        history.push(city);
        localStorage.setItem("history", JSON.stringify(history));
    }
}


// 🔍 Show Search History
function showHistory() {
    let history = JSON.parse(localStorage.getItem("history")) || [];

    let output = "<h3>🔍 Search History</h3>";

    history.forEach(h => {
        output += `<p onclick="quickSearch('${h}')" style="cursor:pointer;">📍 ${h}</p>`;
    });

    document.getElementById("history").innerHTML = output; // ✅ separate section
}


// ⚡ Quick Search
function quickSearch(city) {
    document.getElementById("city").value = city;
    getWeather();
}


// 🧹 Clear
function clearData() {
    document.getElementById("city").value = "";
    document.getElementById("weatherResult").innerHTML = "";
}

function clearTrips() {
    localStorage.removeItem("trips");
    loadTrips();
    alert("All trips deleted ✅");
}


// ✏️ Edit
function editTrip(index) {
    let trips = JSON.parse(localStorage.getItem("trips")) || [];

    let newCity = prompt("Edit city name:", trips[index]);

    if (newCity && newCity.trim() !== "") {
        trips[index] = newCity;
        localStorage.setItem("trips", JSON.stringify(trips));

        loadTrips();
    }
}


// ❌ Delete
function deleteTrip(index) {
    let trips = JSON.parse(localStorage.getItem("trips")) || [];

    trips.splice(index, 1);

    localStorage.setItem("trips", JSON.stringify(trips));

    loadTrips();

    alert("Trip deleted ❌");
}


// 🚀 Load trips when page opens
window.onload = function () {
    loadTrips();
};