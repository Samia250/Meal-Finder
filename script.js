
// Get HTML elements
const searchInput = document.getElementById("searchInput");
const resultLimit = document.getElementById("resultLimit");
const searchBtn = document.getElementById("searchBtn");
const mealContainer = document.getElementById("mealContainer");
const showAllBtn = document.getElementById("showAllBtn");

// API URL
const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

// Store all meals
let allMeals = [];
let displayedCount = 0;

// Search Meal Function
async function searchMeals() {

    const searchText = searchInput.value.trim();
    const limit = Number(resultLimit.value);

    // Check search input
    if (searchText === "") {
        alert("Please enter a meal name!");
        return;
    }

    // Check result limit
    if (!Number.isInteger(limit) || limit < 1) {
        alert("Please enter a valid number of results!");
        return;
    }

    // Clear previous results
    mealContainer.innerHTML = "";
    showAllBtn.style.display = "none";
    allMeals = [];

    // Show loading message
    mealContainer.innerHTML = "<p class='text-center'>Loading meals...</p>";

    try {

        // Fetch data from API
        const response = await fetch(API_URL + encodeURIComponent(searchText));

        // Check response
        if (!response.ok) {
            throw new Error("API request failed");
        }

        // Convert response to JSON
        const data = await response.json();

        // Remove loading message
        mealContainer.innerHTML = "";

        // Check if meals exist
        if (!data.meals) {
            mealContainer.innerHTML =
                "<p class='text-center'>No meals found. Try another search!</p>";
            return;
        }

        // Store all returned meals
        allMeals = data.meals;

        // Display only requested number of meals
        displayMeals(allMeals.slice(0, limit));

        // Show SHOW ALL button if more meals exist
        if (allMeals.length > limit) {
            showAllBtn.style.display = "block";
        }

    } catch (error) {

        mealContainer.innerHTML =
            "<p class='text-center text-danger'>Something went wrong. Please try again.</p>";

        console.log(error);
    }
}


// Display Meals Function
function displayMeals(meals) {

    mealContainer.innerHTML = "";

    meals.forEach(meal => {

        const mealCard = document.createElement("div");

        mealCard.className = "col-md-6 col-lg-4";

        const safe = (value) => String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

        mealCard.innerHTML = `
            <div class="meal-card">

                <img src="${safe(meal.strMealThumb)}"
                     alt="${safe(meal.strMeal)}">

                <h3>${safe(meal.strMeal)}</h3>

                <p class="meal-id">
                    Meal ID: ${safe(meal.idMeal)}
                </p>

                <h4>Meal Title</h4>
                <p>${safe(meal.strMeal)}</p>

                <h4>Cooking Instructions</h4>
                <p>${safe(meal.strInstructions)}</p>

            </div>
        `;

        mealContainer.appendChild(mealCard);

    });
}


// SHOW ALL Button
showAllBtn.addEventListener("click", function() {

    // Display all remaining meals
    displayMeals(allMeals);

    // Hide SHOW ALL button
    showAllBtn.style.display = "none";

});


// Search Button Event
searchBtn.addEventListener("click", searchMeals);


// Search using Enter key
searchInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        searchMeals();
    }

});

resultLimit.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        searchMeals();
    }

});
