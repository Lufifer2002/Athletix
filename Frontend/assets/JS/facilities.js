
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("facilitySearch");
    const sportFilter = document.getElementById("sportFilter");
    const facilitiesGrid = document.getElementById("facilitiesGrid");
    const noResults = document.getElementById("facilityNoResults");
    const resultsCount = document.getElementById("resultsCount");

    if (!facilitiesGrid) return;

    const facilities = facilitiesGrid.querySelectorAll(".venue-card");

    // READ SPORT FROM URL
    const params = new URLSearchParams(window.location.search);
    const selectedSport = params.get("sport");

    if (selectedSport && sportFilter) {
        sportFilter.value = selectedSport;
    }

    // FILTER FACILITIES
    function filterFacilities() {

        const searchValue = searchInput.value.toLowerCase().trim();
        const selectedCategory = sportFilter.value;

        let visibleCount = 0;

        facilities.forEach(function (facility) {

            const name = facility.dataset.name.toLowerCase();
            const sport = facility.dataset.sport.toLowerCase();

            const matchesSearch = name.includes(searchValue);
            const matchesSport =
                selectedCategory === "all" ||
                sport === selectedCategory;

            if (matchesSearch && matchesSport) {

                facility.style.display = "";
                visibleCount++;

            } else {

                facility.style.display = "none";

            }

        });

        resultsCount.textContent =
            visibleCount + " Facilities Available";

        noResults.style.display =
            visibleCount === 0 ? "block" : "none";
    }

    // SEARCH EVENT
    if (searchInput) {
        searchInput.addEventListener("input", filterFacilities);
    }

    // FILTER EVENT
    if (sportFilter) {
        sportFilter.addEventListener("change", filterFacilities);
    }

    // INITIAL FILTER
    filterFacilities();

});
