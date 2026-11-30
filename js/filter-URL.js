import { renderList } from "./render.js";

export function getFiltersFromURL() {
    const params = new URLSearchParams(window.location.search);

    let q = params.get("q");
    if (q === null) {
        q = "";
    } else {
        q = q.trim();
    }

    let status = params.get("status");
    if (status !== "planned" && status !== "done") {
        status = "all";
    }

    return { q, status };
}

export function applyFilters(sessions, filters) {
    return sessions.filter(function (session) {
        const matchesQ = filters.q === "" || session.title.includes(filters.q);
        const matchesStatus = filters.status === "all" || session.status === filters.status;
        return matchesQ && matchesStatus;
    });
}

export function updateURL(filters) {
    let url = window.location.pathname;
    const parts = [];

    if (filters.q !== "") {
        parts.push("q=" + filters.q);
    }

    if (filters.status !== "all") {
        parts.push("status=" + filters.status);
    }

    if (parts.length > 0) {
        url += "?" + parts.join("&");
    }

    window.history.replaceState({}, "", url);
}

export function renderFiltered(container, sessions, filters) {
    const filtered = applyFilters(sessions, filters);
    renderList(container, filtered, sessions.length);
}

export function initFilters(container, sessions) {
    const searchInput = document.querySelector("#search-q");
    const filterStatus = document.querySelector("#filter-status");

    const initialFilters = getFiltersFromURL();
    searchInput.value = initialFilters.q;
    filterStatus.value = initialFilters.status;

    function handleFilterChange() {
        const filters = {
            q: searchInput.value.trim(),
            status: filterStatus.value
        };
        updateURL(filters);
        renderFiltered(container, sessions, filters);
    }

    searchInput.addEventListener("input", handleFilterChange);
    filterStatus.addEventListener("change", handleFilterChange);
}
