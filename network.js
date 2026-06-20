catch (error){
    console.error("Weather fetch error:", error);

    if (errorMessage) {
        errorMessage.textContent =
            error.message || "Unable to fetch weather data. Please try again.";
    }
}