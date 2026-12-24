const params = new URLSearchParams(location.search)
const service = document.querySelector('#service')

if (service) {
    const id = Number(params.get('id'))
    service.selectedIndex = id % 4
}

if (params.has('service') && document.querySelector('.details')) {
    document.querySelector('.details h3').textContent = params.get('service')
    document.querySelector('#visit').textContent = 'Посещение: ' + params.get('date') + ' в ' + params.get('time')
    document.querySelector('#count').textContent = 'Количество человек: ' + params.get('count')
}
