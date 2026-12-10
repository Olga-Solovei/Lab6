const NAME_MIN = 2
const NAME_MAX = 30
const TEXT_MAX = 200

const form = document.getElementById("comment-form")
const nameInput = document.getElementById("name")
const textInput = document.getElementById("text")
const nameHint = document.getElementById("nameHint")
const textHint = document.getElementById("textHint")
const messageBox = document.getElementById("message")
const list = document.getElementById("list")
const emptyMessage = document.getElementById("empty")
const countBox = document.getElementById("count")

let comments = []
let nextId = 1

function showError(inputId, message) {
    document.getElementById(`${inputId}Error`).textContent = message
    document.getElementById(inputId).classList.toggle("invalid", message !== "")
}

function showMessage(text) {
    messageBox.textContent = text
}

const validateName = (value) => {
    const name = value.trim()
    if (name === "") return "Введите имя"
    if (name.length < NAME_MIN) return `Имя слишком короткое: минимум ${NAME_MIN} символа`
    if (name.length > NAME_MAX) return `Имя слишком длинное: максимум ${NAME_MAX} символов`
    return ""
}

const validateText = (value) => {
    const text = value.trim()
    if (text === "") return "Введите комментарий"
    if (text.length > TEXT_MAX) return `Комментарий слишком длинный: максимум ${TEXT_MAX} символов`
    return ""
}

function updateHint(input, hint, max) {
    const length = input.value.trim().length
    hint.textContent = `${length} / ${max}`
    hint.classList.toggle("over", length > max)
}

function createCommentItem(comment) {
    const item = document.createElement("li")

    const body = document.createElement("div")
    body.classList.add("comment-body")

    const head = document.createElement("div")
    head.classList.add("comment-head")

    const number = document.createElement("span")
    number.textContent = `#${comment.id}`
    number.classList.add("number")

    const author = document.createElement("span")
    author.textContent = comment.name
    author.classList.add("author")

    const time = document.createElement("span")
    time.textContent = comment.time
    time.classList.add("time")

    head.append(number, author, time)

    const text = document.createElement("p")
    text.textContent = comment.text
    text.classList.add("comment-text")

    body.append(head, text)

    const deleteButton = document.createElement("button")
    deleteButton.textContent = "Удалить"
    deleteButton.classList.add("delete")
    deleteButton.setAttribute("data-id", comment.id)

    item.append(body, deleteButton)
    return item
}

function render() {
    list.textContent = ""

    for (let i = 0; i < comments.length; i++) {
        list.appendChild(createCommentItem(comments[i]))
    }

    countBox.textContent = `Всего комментариев: ${comments.length}`
    emptyMessage.classList.toggle("hidden", comments.length > 0)
}

function addComment(event) {
    event.preventDefault()
    showMessage("")

    const nameError = validateName(nameInput.value)
    const textError = validateText(textInput.value)

    showError("name", nameError)
    showError("text", textError)

    if (nameError || textError) {
        return
    }

    comments.push({
        id: nextId,
        name: nameInput.value.trim(),
        text: textInput.value.trim(),
        time: new Date().toLocaleTimeString("ru-RU")
    })
    nextId++

    form.reset()
    updateHint(nameInput, nameHint, NAME_MAX)
    updateHint(textInput, textHint, TEXT_MAX)
    nameInput.focus()
    showMessage("Комментарий добавлен")
    render()
}

function deleteComment(id) {
    comments = comments.filter((comment) => comment.id !== id)
    render()
}

form.addEventListener("submit", addComment)

nameInput.addEventListener("input", () => {
    showError("name", "")
    updateHint(nameInput, nameHint, NAME_MAX)
})

textInput.addEventListener("input", () => {
    showError("text", "")
    updateHint(textInput, textHint, TEXT_MAX)
})

list.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete")) {
        const id = Number(event.target.getAttribute("data-id"))
        deleteComment(id)
    }
})

render()
