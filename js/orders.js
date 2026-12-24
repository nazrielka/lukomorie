const services = [
    { name: 'Надувной батут', image: 'attraction_3.png', price: 399, minutes: 20, limit: 12, info: 'Для детей от 6 до 12 лет' },
    { name: 'Карусель', image: 'attraction_1.jpg', price: 344, minutes: 10, limit: 8, info: 'Для детей от 6 до 12 лет' },
    { name: 'Картинг', image: 'attraction_2.jpg', price: 999, minutes: 15, limit: 8, info: 'Для детей от 9 до 16 лет' },
    { name: 'Батут', image: 'attraction_5.png', price: 500, minutes: 15, limit: 4, info: 'От 9 до 16 лет, от 2 участников' },
    { name: 'Вечеринка', image: 'party_12.png', price: 5000, minutes: 120, limit: 12, info: 'Два аниматора и подарок' },
    { name: 'Пика-пика', image: 'animator_3.png', price: 9999, minutes: 60, limit: 1, info: 'Индивидуальный праздник' },
    { name: 'Лучший день', image: 'party_11.png', price: 3000, minutes: 60, limit: 6, info: 'Все аттракционы для детей от 3 до 14 лет' },
    { name: 'Шоу', image: 'party_7.png', price: 5555, minutes: 60, limit: 12, info: 'Программа с тремя аниматорами' }
]

const id = new URLSearchParams(location.search).get('id')
const orders = JSON.parse(localStorage.getItem('lukomorieOrders') || '[]')
const form = document.querySelector('.order form')
const historyList = document.querySelector('.orders')
const details = document.querySelector('.details article')

if (form) {
    const service = document.querySelector('#service')
    const date = document.querySelector('#date')
    const time = document.querySelector('#time')
    const count = document.querySelector('#count')
    const image = document.querySelector('.summary img')
    const today = new Date()
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset())
    date.min = today.toISOString().slice(0, 10)
    if (Array.from(service.options).some(option => option.value === id)) service.value = id

    function total() {
        return services[service.value].price * (service.value < 4 ? count.value : 1)
    }

    function update() {
        const item = services[service.value]
        image.src = 'img/images/' + item.image
        image.alt = item.name
        document.querySelector('.summary h3').textContent = item.name
        document.querySelector('.card-price').textContent = item.price + ' ₽ / ' + item.minutes + ' мин'
        document.querySelector('.description').textContent = item.info + '. Максимум участников — ' + item.limit + '.'
        count.min = service.value === '3' ? 2 : 1
        count.max = item.limit
        count.value = Math.max(count.min, Math.min(item.limit, count.value))
        time.max = new Date((1200 - item.minutes) * 60000).toISOString().slice(11, 16)
        count.oninput()
    }

    count.oninput = function () {
        form.querySelector('h3').textContent = 'Итого: ' + total() + ' ₽'
    }
    service.onchange = update
    update()

    date.oninput = time.oninput = function () {
        time.setCustomValidity('')
    }
    form.onsubmit = function (event) {
        event.preventDefault()
        if (new Date(date.value + 'T' + time.value) <= new Date()) {
            time.setCustomValidity('Выберите будущее время посещения')
            time.reportValidity()
            return
        }
        const order = {
            id: Date.now(),
            service: service.value,
            date: date.value.split('-').reverse().join('.'),
            time: time.value,
            count: count.value,
            total: total()
        }
        orders.unshift(order)
        localStorage.setItem('lukomorieOrders', JSON.stringify(orders))
        location.href = 'order_detail.html?id=' + order.id
    }
}

function showOrder(order) {
    const item = services[order.service]
    const row = document.createElement('a')
    row.className = 'order-row'
    row.href = 'order_detail.html?id=' + order.id
    const image = document.createElement('img')
    image.src = 'img/images/' + item.image
    image.alt = item.name
    const text = document.createElement('div')
    const title = document.createElement('h4')
    title.textContent = item.name
    const date = document.createElement('p')
    date.textContent = order.date + ' в ' + order.time
    const price = document.createElement('strong')
    price.textContent = order.total + ' ₽'
    text.append(title, date, price)
    row.append(image, text)
    return row
}

if (historyList && orders.length) {
    historyList.replaceChildren(...orders.map(showOrder))
}

if (details) {
    const order = orders.find(item => String(item.id) === id)
    if (order) {
        const row = showOrder(order)
        row.removeAttribute('href')
        details.prepend(row)
        const item = services[order.service]
        details.querySelector(':scope > p').textContent =
            (order.service < 4 ? 'Билетов: ' : 'Гостей: ') + order.count + ' · ' + item.minutes + ' мин'
        const notice = document.createElement('p')
        notice.className = 'notice'
        notice.textContent = 'Бронирование не подтверждено. Оплата не проводилась.'
        details.lastElementChild.before(notice)
    }
}
