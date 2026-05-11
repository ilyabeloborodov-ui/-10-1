const bookList = ["Война и мир", "Чук и Гек", "Мастер и Маргарита", "Золушка", "Крейсера", "12 стульев"]

function renderList(array) {
    listEl.innerHTML = ""
    for (let i = 0; i < array.length; i++) {
        const liEl = document.createElement("Li")
        liEl.textContent = `${i + 1}) ${array[i]}`
        listEl.append(liEl)
    }
}

function search(array, request) {
    let result = -1;
    for (let i = 0; i < array.length; i++) {
        if (request === array[i]) {
            result = i
            break
        };
    }
    return result
}

const listEl = document.createElement("ul")
document.body.append(listEl)
renderList(bookList)

const addBookBtn = document.querySelector('.add-new-btn');
addBookBtn.onclick = function () {
    const newBook = prompt("Ведите название новой книги!")
    if (newBook == "") {
        alert("Название книги не введено!")
        return
    }
    if (newBook == null)
        {return}

    console.log(newBook)
    bookList.push(newBook)
    renderList(bookList)
}


const searchBtn = document.querySelector('.search-btn');
searchBtn.onclick = function () {
    const request = prompt("Ведите название книги для поиска!")
    if (request == "") {
        alert("Вы не ввели запрос для поиска, попробуйте снова");
        return
    }
    const findIndex = search(bookList, request)
    if (findIndex == -1) {
        alert("Ничего не найдено, попробуйте снова!")
    }
    else {
        console.log(findIndex)
        document.querySelector(`Li:nth-child(${findIndex + 1})`).style.color = "red"
        document.querySelector(`Li:nth-child(${findIndex + 1})`).style.backgroundColor = "yellow"
        document.querySelector(`Li:nth-child(${findIndex + 1})`).style.margin = "10px"
    }
}

