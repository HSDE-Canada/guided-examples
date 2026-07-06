const countryInput = document.querySelector("#country-input");
const searchButton = document.querySelector("#search-button");
const result = document.querySelector("#result");

async function searchCountry() {
  const countryName = countryInput.value.trim();

  if (countryName === "") {
    result.innerHTML = `<p class="error">Please enter a country name first.</p>`;
    return;
  }

  const apiUrl = `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}`;

  result.textContent = "Loading country data...";

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("Country not found");
    }

    const data = await response.json();
    const country = data[0];

    const name = country.name.common;
    const capital = country.capital ? country.capital[0] : "No capital listed";
    const region = country.region;
    const population = country.population.toLocaleString();

    result.innerHTML = `
      <h2>${name}</h2>
      <p>Capital: ${capital}</p>
      <p>Region: ${region}</p>
      <p>Population: ${population}</p>
    `;
  } catch (error) {
    result.innerHTML = `<p class="error">Country not found. Please try again.</p>`;
  }
}

searchButton.addEventListener("click", searchCountry);

countryInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchCountry();
  }
});
