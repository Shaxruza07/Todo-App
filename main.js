

let input = document.querySelector("#input")
let btn = document.querySelector("#btn")
let ul = document.querySelector("#lists")
let form = document.querySelector("#form")
let del = document.querySelector("#del")
let error = document.getElementById("error")

let todos = JSON.parse(localStorage.getItem("todos")) || []

todos.forEach((item) => {

    let li = document.createElement("li")
    let button = document.createElement("button")
    li.textContent = item
    button.textContent = "del"
    li.appendChild(button)
    ul.appendChild(li)

})

form.addEventListener("submit", (e) => {
    e.preventDefault()
    let value= input.value.trim()

    if(value === ""){
        
        error.textContent = "Biron habar yozing..."
       setTimeout(() => {
        error.textContent = ""
       }, 2000)

    }else {
        let li = document.createElement("li")
        let button = document.createElement("button")

        button.textContent = "del"
        li.textContent = value 
        li.appendChild(button)
        ul.appendChild (li)
        todos.push(value)
        localStorage.setItem("todos", JSON.stringify(todos))
        input.value = ""
    }
}) 

ul.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        let li = e.target.parentElement
        let text = li.firstChild.textContent

        li.remove()
        todos = todos.filter(item => item !== text)

        localStorage.setItem("todos",JSON.stringify(todos))

        e.target.preventElement.remove()
    }
})

del.addEventListener("click", (e) => {
 li.remove()
})