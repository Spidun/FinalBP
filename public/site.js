const menuElement = document.querySelector('#menu')
const eventsElement = document.querySelector('#events')
const eventElement = document.querySelector('#event')
const apiBaseUrl = '/api/v1'

const showMenu = items => {
    menuElement.innerHTML = items.map(item => `
        <div class="card">
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <p class="price">$${Number(item.price).toFixed(2)}</p>
        </div>
    `).join('')
}

const showEvents = events => {
    eventsElement.innerHTML = events.map(event => `
        <li><a href="/event/${event._id}">${event.name}</a> &mdash; ${event.date}</li>
    `).join('')
}

const showError = (element, error) => {
    element.textContent = error.message
}

const fetchJson = async (url, options) => {
    const response = await fetch(url, options)
    const contentType = response.headers.get('content-type') || ''
    const result = contentType.includes('application/json')
        ? await response.json()
        : { error: `API returned ${response.status} ${response.statusText}` }

    if (!response.ok) {
        throw new Error(result.error || 'Request failed')
    }

    return result
}

const loadMenu = async () => {
    try {
        const result = await fetchJson(`${apiBaseUrl}/menu`)
        showMenu(result.menu)
    } catch (error) {
        showError(menuElement, error)
    }
}

const loadEvents = async () => {
    try {
        const result = await fetchJson(`${apiBaseUrl}/events`)
        showEvents(result.events)
    } catch (error) {
        showError(eventsElement, error)
    }
}

const loadEvent = async () => {
    const eventId = location.pathname.split('/').pop()

    try {
        const event = await fetchJson(`${apiBaseUrl}/events/${encodeURIComponent(eventId)}`)
        eventElement.innerHTML = `
            <h1>${event.name}</h1>
            <p><strong>Location:</strong> ${event.location}</p>
            <p><strong>Date:</strong> ${event.date}</p>
            <p><strong>Time:</strong> ${event.time}</p>`
    } catch {
        eventElement.textContent = 'Event not found.'
    }
}

if (menuElement) loadMenu()
if (eventsElement) loadEvents()
if (eventElement) loadEvent()

document.querySelectorAll('form[data-url]').forEach(form => {
    form.addEventListener('submit', async event => {
        event.preventDefault()
        const message = form.querySelector('.msg')
        const body = Object.fromEntries(new FormData(form))

        try {
            await fetchJson(form.dataset.url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            })

            message.textContent = 'Added!'
            form.reset()
        } catch (error) {
            showError(message, error)
        }
    })
})
