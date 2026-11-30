

import { loadSessions } from "./localStorage.js";
import { renderList, renderStorageError } from "./render.js";
import { getFiltersFromURL, applyFilters, initFilters } from "./filter-URL.js";


export const sessions = [];
export let editingId = null;

export function setEditingId(value) {
    editingId = value;
}

const storageErrorContainer = document.querySelector("#storage-error-container");
const outputContainer = document.querySelector("#app-output");

const result = loadSessions();

if (result.error) {
    renderStorageError(storageErrorContainer);
}

sessions.push(...result.sessions);

const filters = getFiltersFromURL();
const filtered = applyFilters(sessions, filters);

renderList(outputContainer, filtered, sessions.length);

initFilters(outputContainer, sessions);