const events = [
    {
        title: "Midnight Coding Marathon",
        date: "2026-02-05",
        category: "Workshop",
        description: "Overnight coding challenge with prizes and mentors."
    },
    {
        title: "Campus Street Football League",
        date: "2026-02-06",
        category: "Sports",
        description: "Fast-paced football matches between departments."
    },
    {
        title: "Future of Space Technology",
        date: "2026-02-07",
        category: "Lecture",
        description: "Guest lecture by an ISRO research scientist."
    },
    {
        title: "Cultural Fusion Night",
        date: "2026-02-08",
        category: "Cultural",
        description: "Music, dance and food from around the world."
    },
    {
        title: "Startup Pitch Arena",
        date: "2026-02-09",
        category: "Workshop",
        description: "Pitch your startup ideas to real investors."
    },
    {
        title: "Women in Sports Summit",
        date: "2026-02-10",
        category: "Sports",
        description: "Talks and panels with professional athletes."
    }
];

const eventsPerPage = 5;
let currentPage = 1;
let filteredEvents = [...events];

const container = document.getElementById("eventsContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function renderEvents() {
    container.innerHTML = "";

    const start = (currentPage - 1) * eventsPerPage;
    const end = start + eventsPerPage;

    filteredEvents.slice(start, end).forEach(event => {
        const card = document.createElement("div");
        card.className = "event-card";

        card.innerHTML = `
            <span class="event-tag">${event.category}</span>
            <h3>${event.title}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button>View Details</button>
        `;

        container.appendChild(card);
    });

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = end >= filteredEvents.length;
}

function applyFilters() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;
    const dateFilter = document.getElementById("dateFilter").value;

    const today = new Date();
    const weekEnd = new Date();
    weekEnd.setDate(today.getDate() + 7);

    filteredEvents = events.filter(event => {
        const matchesSearch =
            event.title.toLowerCase().includes(search) ||
            event.date.includes(search);

        const matchesCategory =
            category === "All" || event.category === category;

        const eventDate = new Date(event.date);
        let matchesDate = true;

        if (dateFilter === "Today") {
            matchesDate = eventDate.toDateString() === today.toDateString();
        } else if (dateFilter === "Week") {
            matchesDate = eventDate >= today && eventDate <= weekEnd;
        }

        return matchesSearch && matchesCategory && matchesDate;
    });

    currentPage = 1;
    renderEvents();
}

document.getElementById("searchInput").addEventListener("input", applyFilters);
document.getElementById("categoryFilter").addEventListener("change", applyFilters);
document.getElementById("dateFilter").addEventListener("change", applyFilters);

prevBtn.addEventListener("click", () => {
    currentPage--;
    renderEvents();
});

nextBtn.addEventListener("click", () => {
    currentPage++;
    renderEvents();
});

renderEvents();
