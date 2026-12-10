
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("sportSearch");
    const sportsGrid = document.getElementById("sportsGrid");
    const noResults = document.getElementById("noResults");

    if (!searchInput || !sportsGrid) return;

    const sports = sportsGrid.querySelectorAll(".game-card");

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;

        sports.forEach(function (sport) {

            const sportName = sport.dataset.name.toLowerCase();

            if (sportName.includes(searchValue)) {
                sport.style.display = "";
                visibleCount++;
            } else {
                sport.style.display = "none";
            }

        });

        noResults.style.display = visibleCount === 0 ? "block" : "none";

    });

});
