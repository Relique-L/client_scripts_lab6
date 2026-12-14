const form = document.getElementById("comment-form");
const nameInput = document.getElementById("name-input");
const commentInput = document.getElementById("comment-input");
const errorEl = document.getElementById("form-error");
const listEl = document.getElementById("comments-list");
const counterEl = document.getElementById("comment-counter");
const emptyStateEl = document.getElementById("empty-state");

const comments = []; // {id, name, text}
let nextId = 1;

// валидация
function validate(rawName, rawComment) {
    const name = String(rawName).trim();
    const text = String(rawComment).trim();

    if (name.length < 2) {
        return {
            valid: false,
            error: `Имя должно содержать минимум 2 символа`
        };
    }
    if (name.length > 30) {
        return {
            valid: false,
            error: `Имя должно быть не длиннее 30 символов`
        };
    }
    if (text.length < 1) {
        return {
            valid: false,
            error: "Комментарий не может быть пустым"
        };
    }
    if (text.length > 200) {
        return {
            valid: false,
            error: `Комментарий должен быть не длиннее 200 символов`
        };
    }
    return {valid: true, name, text};
}

// форма
form.addEventListener("submit", (event) => {
    event.preventDefault(); // breakpoint сюды

    const result = validate(nameInput.value, commentInput.value);

    if (!result.valid) {
        // сообщение об ошибке
        errorEl.textContent = result.error;
        errorEl.hidden = false;
        return;
    }
    errorEl.textContent = "";
    errorEl.hidden = true;

    comments.push({
        id: nextId++,
        name: result.name,
        text: result.text,
    });

    render();
    nameInput.value = "";
    commentInput.value = "";
    nameInput.focus();
});

// создание DOM комментария
function createCommentElement(comment, index) {
    const li = document.createElement("li");
    li.className = "comment-item";
    li.dataset.id = String(comment.id);

    const header = document.createElement("div");
    header.className = "comment-header";

    const authorWrap = document.createElement("div");
    const numberSpan = document.createElement("span");
    numberSpan.className = "comment-number";
    numberSpan.textContent = `#${index + 1}`;
    const authorSpan = document.createElement("span");
    authorSpan.className = "comment-author";
    authorSpan.textContent = comment.name;
    authorWrap.appendChild(numberSpan);
    authorWrap.appendChild(authorSpan);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Удалить";
    deleteBtn.dataset.action = "delete";
    deleteBtn.dataset.id = String(comment.id);

    header.appendChild(authorWrap);
    header.appendChild(deleteBtn);

    const textEl = document.createElement("p");
    textEl.className = "comment-text";
    textEl.textContent = comment.text;

    li.appendChild(header);
    li.appendChild(textEl);

    return li;
}

// показ комментов
function render() {
    listEl.textContent = "";

    comments.forEach((comment, index) => {
        listEl.appendChild(createCommentElement(comment, index));
    });

    counterEl.textContent = String(comments.length);
    emptyStateEl.hidden = comments.length > 0;
}

// удаление
listEl.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement))
        return;
    if (target.dataset.action !== "delete")
        return;

    const id = Number(target.dataset.id);
    const idx = comments.findIndex((c) => c.id === id);
    if (idx === -1)
        return;

    comments.splice(idx, 1);
    render();
});

render();