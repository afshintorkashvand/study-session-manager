import { setEditingId, editingId, sessions } from "./script.js";
import { getNextId, saveSessions } from "./localStorage.js";
import { renderStorageError, renderList, createEl } from "./render.js";

const form = document.querySelector("#session-form");
const formTitle = document.querySelector("#form-title");
const titleInput = document.querySelector("#title");
const minutesInput = document.querySelector("#minutes");
const status = document.querySelector("#status");
const submitBtn = document.querySelector("#submit-btn");
const containerOutPut = document.querySelector("#app-output");


form.addEventListener("submit", function (e) {
    e.preventDefault();

    const titleValue = titleInput.value.trim();
    const minutesRaw = minutesInput.value.trim();
    const statusValue = status.value;

    if (titleValue === "") {
        alert('عنوان نمی‌تواند خالی باشد.');
        return;
    }

    if (titleValue.length > 50) {
        alert('عنوان نباید بیشتر از ۵۰ کاراکتر باشد.');
        return;
    }

    if (minutesRaw === '') {
        alert('دقیقه نمی‌تواند خالی باشد.');
        return;
    }

    const minutesValue = Number(minutesRaw);
    if (isNaN(minutesValue)) {
        alert('دقیقه باید یک عدد باشد.');
        return;
    }

    if (minutesValue < 10 || minutesValue > 180) {
        alert('دقیقه باید بین ۱۰ تا ۱۸۰ باشد.');
        return;
    }

    if (editingId !== null) {
        const session = sessions.find(item => item.id === editingId);
        if (session) {
            session.title = titleValue;
            session.minutes = minutesValue;
            session.status = statusValue;
        }
        setEditingId(null);
    } else {
        const newSession = {
            id: getNextId(sessions),
            title: titleValue,
            minutes: minutesValue,
            status: statusValue
        };
        sessions.push(newSession);
    }

    saveSessions(sessions);
    form.reset();
    setEditingId(null);

    formTitle.textContent = 'افزودن جلسه';
    submitBtn.textContent = 'افزودن';
    const cancelBtn = document.querySelector('#cancel-btn');
    if (cancelBtn) cancelBtn.remove();

    renderList(containerOutPut, sessions, sessions.length);
});


form.addEventListener('click', function (e) {
    if (e.target.id === 'cancel-btn') {
        form.reset();
        setEditingId(null);
        formTitle.textContent = 'افزودن جلسه';
        submitBtn.textContent = 'افزودن';
        const cancelBtn = document.querySelector('#cancel-btn');
        if (cancelBtn) cancelBtn.remove();
    }
});


containerOutPut.addEventListener('click', function (e) {
    const button = e.target.closest('button');
    if (!button) return;

    const row = button.closest('.session-row');
    if (!row) return;
    const id = Number(row.dataset.id);

    const action = button.dataset.action;

    if (action === 'edit') {
        const session = sessions.find(item => item.id === id);
        if (!session) return;

        titleInput.value = session.title;
        minutesInput.value = session.minutes;
        status.value = session.status;
        formTitle.textContent = 'ویرایش جلسه';
        submitBtn.textContent = 'ذخیره تغییرات';

        setEditingId(id);

        if (!document.querySelector('#cancel-btn')) {
            const cancelBtn = createEl('button', '', 'انصراف');
            cancelBtn.id = 'cancel-btn';
            cancelBtn.type = 'button';
            form.append(cancelBtn);
        }
    } else if (action === 'delete') {
        const index = sessions.findIndex(s => s.id === id);
        if (index === -1) return;

        sessions.splice(index, 1);

        if (editingId === id) {
            setEditingId(null);
            form.reset();
            formTitle.textContent = 'افزودن جلسه';
            submitBtn.textContent = 'افزودن';
            const cancelBtn = document.querySelector('#cancel-btn');
            if (cancelBtn) cancelBtn.remove();
        }

        saveSessions(sessions);
        renderList(containerOutPut, sessions, sessions.length);
    }
});