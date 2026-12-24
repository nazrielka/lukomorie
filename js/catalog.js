const panel = document.querySelector('.filter-panel')
const search = panel.querySelector('input')
const [duration, sort] = panel.querySelectorAll('select')
const list = document.querySelector('.cards')
const cards = Array.from(list.children)

function price(card) {
    return parseInt(card.querySelector('.card-price').textContent)
}

panel.oninput = function () {
    const result = cards.filter(card => {
        const name = card.querySelector('h4').textContent.toLowerCase()
        const text = card.querySelector('.card-price').textContent
        return name.includes(search.value.trim().toLowerCase()) && text.includes(duration.value)
    })
    result.sort((a, b) => (price(a) - price(b)) * sort.value)
    list.replaceChildren(...result)
    list.nextElementSibling.hidden = result.length > 0
}
