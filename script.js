
// Display popup after a new recommendation is submitted
function showPopup() {
    alert("Thank you! Your recommendation has been submitted successfully.");
}

// Handle recommendation submission
const recommendationForm = document.getElementById("recommendation-form");

recommendationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const visitorName = document.getElementById("visitor-name").value.trim();
    const recommendationText = document.getElementById("new-recommendation").value.trim();

    // Do not submit an empty recommendation
    if (recommendationText === "") {
        return;
    }

    // Create a new recommendation card
    const recommendationCard = document.createElement("div");

    recommendationCard.className = "recommendation-card";

    // Add the visitor's name if provided
    if (visitorName !== "") {
        recommendationCard.textContent =
            '"' + recommendationText + '" — ' + visitorName;
    } else {
        recommendationCard.textContent =
            '"' + recommendationText + '"';
    }

    // Add the recommendation to the page
    document.getElementById("recommendation-list")
        .appendChild(recommendationCard);

    // Clear the form
    recommendationForm.reset();

    // Show popup only after successful submission
    showPopup();
});
