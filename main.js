const input = document.querySelector("input")
const btn = document.querySelector('button')
const list = document.querySelector('.list')
const arr  = []

function reverseF() {
    if (!input.value.trim()) return alert("Error")
    const letters = input.value.trim()
    list.innerHTML = ' '
    arr.push(letters)
    arr.map(el => {
        const reverse = el.split("").reverse().join("")
        const li = document.createElement('li')
        li.innerHTML = reverse
        list.append(li)

    })
    input.value = ""
}

btn.addEventListener ("click", reverseF )
input.addEventListener('keydown', function (e) {
    if(e.key === 'Enter') reverseF()
})

document.querySelector("ul").style.listStyleType = "none"