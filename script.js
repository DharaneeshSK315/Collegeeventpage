 const events = [
    { title: "Annual Basketball Championship", date: "2026-02-05", time: "14:00", location: "Main Sports Arena", category: "Sports", desc: "Watch our college basketball team compete in the regional championship finals. Join us for a thrilling match!" },
    { title: "Guest Lecture: Future of AI", date: "2026-02-10", time: "15:00", location: "Grand Auditorium", category: "Guest Lectures", desc: "Dr. Sarah Chen from MIT will discuss the latest advancements in artificial intelligence and ethics." },
    { title: "Spring Cultural Festival", date: "2026-02-14", time: "10:00", location: "Campus Quad", category: "Cultural", desc: "Celebrate diversity with performances, food stalls, and exhibitions from various cultures." },
    { title: "Swimming Competition", date: "2026-02-15", time: "11:00", location: "Aquatic Center", category: "Sports", desc: "Inter-college swimming competition featuring athletes from across the region." },
    { title: "Data Science Workshop", date: "2026-02-18", time: "13:00", location: "Computer Lab 201", category: "Workshops", desc: "Learn the fundamentals of data analysis, machine learning, and visualization tools." },
    { title: "Nobel Laureate Talk", date: "2026-02-20", time: "16:00", location: "Science Hall", category: "Guest Lectures", desc: "Insights on innovative climate solutions and renewable energy." },
    { title: "Tennis Tournament Finals", date: "2026-02-25", time: "10:00", location: "Tennis Courts", category: "Sports", desc: "The culmination of the semester-long tournament." },
    { title: "Photography Masterclass", date: "2026-02-28", time: "14:00", location: "Art Studio B", category: "Workshops", desc: "Award winning photographer Maria Santos teaches composition and lighting." },
    { title: "Entrepreneurship Summit", date: "2026-03-02", time: "09:00", location: "Business School Atrium", category: "Guest Lectures", desc: "Industry leaders share their startup journeys." },
    { title: "Music and Arts Night", date: "2026-03-05", time: "19:00", location: "Performing Arts Center", category: "Cultural", desc: "An evening showcasing student talent in music, theater, and visual arts." }
];

let filteredEvents = [...events];
let currentPage = 1;
const eventsPerPage = 4;

function init() {
    renderEvents();
    setupEventListeners();
}

function renderEvents() {
    const grid = document.getElementById('eventGrid');
    grid.innerHTML = "";

    const startIndex = (currentPage - 1) * eventsPerPage;
    const paginatedItems = filteredEvents.slice(startIndex, startIndex + eventsPerPage);

    paginatedItems.forEach(event => {
        const tagClass = event.category.toLowerCase().includes('sports') ? 'tag-sports' : 
                         event.category.toLowerCase().includes('workshop') ? 'tag-workshops' : 
                         event.category.toLowerCase().includes('lecture') ? 'tag-lectures' : 'tag-cultural';

        grid.innerHTML += `
            <div class="event-card">
                <span class="category-tag ${tagClass}">${event.category}</span>
                <h3>${event.title}</h3>
                <div class="event-info"><i class="far fa-calendar"></i> ${event.date} &nbsp; <i class="far fa-clock"></i> ${event.time}</div>
                <div class="event-info"><i class="fas fa-map-marker-alt"></i> ${event.location}</div>
                <p class="event-desc">${event.desc.substring(0, 100)}...</p>
                <button class="view-btn">View Details</button>
            </div>
        `;
    });

    document.getElementById('resultsCount').innerText = `Showing ${paginatedItems.length} of ${filteredEvents.length} events`;
    renderPagination();
}

function renderPagination() {
    const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);
    const container = document.getElementById('pagination');
    container.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.innerText = i;
        if (i === currentPage) btn.classList.add('active');
        btn.onclick = () => { currentPage = i; renderEvents(); window.scrollTo(0, 500); };
        container.appendChild(btn);
    }
}

function setupEventListeners() {
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('categoryFilter').addEventListener('change', applyFilters);
}

function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;

    filteredEvents = events.filter(e => {
        const matchesSearch = e.title.toLowerCase().includes(searchTerm) || e.date.includes(searchTerm);
        const matchesCategory = category === "All" || e.category === category;
        return matchesSearch && matchesCategory;
    });

    currentPage = 1;
    renderEvents();
}

init();