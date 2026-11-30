

export function createEl(tag, className = "", text = "") {
    const el = document.createElement(tag)
    el.className = className
    el.textContent = text

    return el
}

export function renderStorageError(container) {
    container.replaceChildren()
    const box = createEl("div", "error-box", 'داده‌های ذخیره‌شده نامعتبر بودند و پاک شدند')
    container.append(box)
}

export function renderSummary(outputContainer, filteredSessions) {
    const summary = createEl("div", "summary-box");

    const numOfSessions = filteredSessions.length;
    const totalMinutes = filteredSessions.reduce(function (sum, session) {
        return sum + session.minutes;
    }, 0);

    const p = createEl('p', '', `${numOfSessions} جلسه • مجموع ${totalMinutes} دقیقه`);
    summary.appendChild(p);

    outputContainer.append(summary);
}

function createSessionRow(session) {
    const rowDown = createEl("div", "session-row")
    rowDown.dataset.id = session.id
    const info = createEl("div", "session-info");
    const title = createEl('div', 'session-title', session.title);
    const minutes = createEl('div', 'session-minutes', `${session.minutes} دقیقه`);
    const badge = createEl('span', `session-badge ${session.status}`);
    badge.textContent = session.status === 'planned' ? 'برنامه‌ریزی‌شده' : 'انجام‌شده';

    info.append(title, minutes, badge)

    const actions = createEl('div', 'session-actions');
    const editBtn = createEl('button', 'edit-btn', 'ویرایش');
    editBtn.dataset.action = 'edit';

    const deleteBtn = createEl('button', 'delete-btn', 'حذف');
    deleteBtn.dataset.action = 'delete';

    actions.append(editBtn, deleteBtn)
    rowDown.append(info, actions)

    return rowDown
}

export function renderList (outputContainer, filteredSessions, totalSessionsCount ){
    outputContainer.replaceChildren()
    renderSummary(outputContainer, filteredSessions)
     if (filteredSessions.length === 0) {
        const empty = createEl('div', 'empty-state');
        if (totalSessionsCount === 0) {
            empty.textContent = 'هنوز جلسه‌ای ثبت نشده است.';
        } else {
            empty.textContent = 'با این فیلتر جلسه‌ای پیدا نشد.';
        }
        outputContainer.append(empty);
        return;
    }

    filteredSessions.forEach(session => {
        outputContainer.append(createSessionRow(session));
    });
}