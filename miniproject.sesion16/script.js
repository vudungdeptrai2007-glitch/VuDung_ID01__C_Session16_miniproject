let tasks = [

    "quét nhà ",
    "giặt quần áo",
]

let list = document.getElementById("todoList")

function renderList() {
    list.innerHTML = "";

    tasks.forEach(task => {
        let lists = document.createElement("lists")
        li.textContent = task
        list.appendChild(li)
    })
}

renderList()