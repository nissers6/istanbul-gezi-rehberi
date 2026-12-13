const places = [
    {
        id: 1,
        step: "1. Durak",
        day: "1",
        dayLabel: "1. Gün • Tarihi Yarımada",
        title: "Ayasofya-i Kebir Cami-i Şerifi",
        summary: "Bizans ve Osmanlı mimarisinin zirvesi. Rotaya sabah erken saatlerde buradan başlamak kalabalıktan kaçınmanızı sağlar.",
        transit: "Başlangıç Noktası (T1 Tramvay - Sultanahmet Durağı)",
        duration: "1.5 - 2 Saat",
        bestTime: "09:00 - 10:30",
        tip: "Üst galeri katındaki mozaikleri görmek için sabah açılış saatinde gitmeniz sıra beklemenizi önler.",
        image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        step: "2. Durak",
        day: "1",
        dayLabel: "1. Gün • Tarihi Yarımada",
        title: "Topkapı Sarayı",
        summary: "Osmanlı İmparatorluğu'nun 400 yıl boyunca yönetildiği, Boğaz ve Haliç manzaralı görkemli saray kompleksi.",
        transit: "Ayasofya'nın hemen arkasından 4 dakikalık yürüyüş",
        duration: "2.5 - 3 Saat",
        bestTime: "11:00 - 14:00",
        tip: "Salı günleri kapalıdır. Harem dairesi ve Kutsal Emanetler bölümünü mutlaka rotanıza ekleyin.",
        image: "https://images.unsplash.com/photo-1622587853578-dd1bf9608d26?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        step: "3. Durak",
        day: "1",
        dayLabel: "1. Gün • Tarihi Yarımada",
        title: "Yerebatan Sarnıcı",
        summary: "336 mermer sütunu, mistik aydınlatması ve Medusa başlarıyla büyüleyen yeraltı su sarayı.",
        transit: "Topkapı Sarayı çıkışından 6 dakikalık yürüyüş",
        duration: "45 Dakika",
        bestTime: "14:30 - 15:30",
        tip: "Öğle sıcağında serinlemek için harika bir duraktır. Çıkışta Sultanahmet köftecilerine uğrayabilirsiniz.",
        image: "https://images.unsplash.com/photo-1589561454226-796a8aa89b05?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        step: "4. Durak",
        day: "1",
        dayLabel: "1. Gün • Tarihi Yarımada",
        title: "Kapalıçarşı & Mısır Çarşısı",
        summary: "Dünyanın en eski alışveriş merkezlerinden Kapalıçarşı'dan baharat kokulu Mısır Çarşısı'na inen tarihi yürüyüş.",
        transit: "Yerebatan Sarnıcı'ndan Çemberlitaş yönüne 10 dk yürüyüş",
        duration: "2 Saat",
        bestTime: "16:00 - 18:00",
        tip: "Kapalıçarşı'nın Nuruosmaniye kapısından girip Mahmutpaşa yokuşundan aşağı yürüyerek Mısır Çarşısı'na doğrudan ulaşabilirsiniz.",
        image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        step: "5. Durak",
        day: "2",
        dayLabel: "2. Gün • Galata & Beyoğlu",
        title: "Galata Kulesi",
        summary: "360 derecelik panoramik İstanbul manzarasıyla şehrin en ikonik ortaçağ kulesi.",
        transit: "Karaköy İskelesi'nden veya Şişhane Metro'dan 5 dk yürüyüş",
        duration: "1 Saat",
        bestTime: "09:30 - 11:00",
        tip: "Kule etrafındaki ara sokaklarda kahvaltı veya kahve molası verip ardından İstiklal Caddesi'ne doğru yürüyebilirsiniz.",
        image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        step: "6. Durak",
        day: "2",
        dayLabel: "2. Gün • Galata & Beyoğlu",
        title: "İstiklal Caddesi & Pera",
        summary: "Nostaljik tramvayı, tarihi pasajları, kiliseleri ve sanat galerileriyle İstanbul'un kültür ekseni.",
        transit: "Galata Kulesi'nden Galip Dede Caddesi boyunca 7 dk yürüyüş",
        duration: "2 - 2.5 Saat",
        bestTime: "12:00 - 15:00",
        tip: "Çiçek Pasajı, Atlas Pasajı ve St. Antuan Kilisesi'ni cadde boyunca sırayla gezebilirsiniz.",
        image: "https://images.unsplash.com/photo-1565017228812-8c6f33b72363?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        step: "7. Durak",
        day: "3",
        dayLabel: "3. Gün • Boğaz & Anadolu",
        title: "Dolmabahçe Sarayı & Ortaköy",
        summary: "Boğaz kıyısındaki ihtişamlı saray ziyareti sonrası Ortaköy Meydanı'nda Boğaz Köprüsü manzarası.",
        transit: "Taksim'den F1 Füniküler ile Kabataş'a inip 5 dk yürüyüş",
        duration: "3 Saat",
        bestTime: "10:00 - 13:30",
        tip: "Dolmabahçe çıkışında sahil hattını takip ederek Çırağan Caddesi üzerinden Ortaköy'e keyifli bir yürüyüş yapabilirsiniz.",
        image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        step: "8. Durak",
        day: "3",
        dayLabel: "3. Gün • Boğaz & Anadolu",
        title: "Kadıköy & Moda Sahili",
        summary: "Tarihi çarşısı, bağımsız kafeleri ve gün batımında eşsiz Tarihi Yarımada silüetiyle Anadolu Yakası finali.",
        transit: "Beşiktaş İskelesi'nden Kadıköy vapuru (20 Dakika)",
        duration: "3 Saat",
        bestTime: "16:30 - Gün Batımı",
        tip: "Kadıköy Çarşısı'nda akşam yemeği yedikten sonra Moda Sahili'nde gün batımını izleyerek geziyi tamamlayabilirsiniz.",
        image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80"
    }
];

// LocalStorage'dan gidilen yerleri yükle
let visitedIds = JSON.parse(localStorage.getItem("istanbul_visited")) || [];
let currentFilter = "all";

const routeListEl = document.getElementById("route-list");
const progressTextEl = document.getElementById("progress-text");
const progressBarFillEl = document.getElementById("progress-bar-fill");
const filterButtons = document.querySelectorAll(".filter-btn");

// Modal elemanları
const modal = document.getElementById("detail-modal");
const closeModalBtn = document.getElementById("close-modal");

function updateProgress() {
    const total = places.length;
    const completed = visitedIds.length;
    const percent = Math.round((completed / total) * 100);
    progressTextEl.textContent = `${completed} / ${total} Durak Tamamlandı (%${percent})`;
    progressBarFillEl.style.width = `${percent}%`;
}

function renderPlaces() {
    routeListEl.textContent = "";

    const filtered = currentFilter === "all"
        ? places
        : places.filter(p => p.day === currentFilter);

    filtered.forEach(place => {
        const isVisited = visitedIds.includes(place.id);

        const card = document.createElement("article");
        card.className = `place-card ${isVisited ? "visited" : ""}`;

        const img = document.createElement("img");
        img.src = place.image;
        img.alt = place.title;
        img.className = "place-img";

        const body = document.createElement("div");
        body.className = "place-body";

        const topDiv = document.createElement("div");

        const header = document.createElement("div");
        header.className = "place-header";

        const badge = document.createElement("span");
        badge.className = "step-badge";
        badge.textContent = place.step;

        const dayTag = document.createElement("span");
        dayTag.className = "day-tag";
        dayTag.textContent = place.dayLabel;

        header.append(badge, dayTag);

        const title = document.createElement("h2");
        title.className = "place-title";
        title.textContent = place.title;

        const summary = document.createElement("p");
        summary.className = "place-summary";
        summary.textContent = place.summary;

        const transit = document.createElement("div");
        transit.className = "transit-info";
        transit.textContent = `Ulaşım: ${place.transit}`;

        topDiv.append(header, title, summary, transit);

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const detailBtn = document.createElement("button");
        detailBtn.className = "btn btn-detail";
        detailBtn.textContent = "Gezi İpucu & Süre";
        detailBtn.addEventListener("click", () => openModal(place));

        const visitBtn = document.createElement("button");
        visitBtn.className = `btn btn-visit ${isVisited ? "done" : ""}`;
        visitBtn.textContent = isVisited ? "✓ Gidildi" : "Gidildi İşaretle";
        visitBtn.addEventListener("click", () => toggleVisit(place.id));

        actions.append(detailBtn, visitBtn);
        body.append(topDiv, actions);
        card.append(img, body);
        routeListEl.appendChild(card);
    });

    updateProgress();
}

function toggleVisit(id) {
    if (visitedIds.includes(id)) {
        visitedIds = visitedIds.filter(item => item !== id);
    } else {
        visitedIds.push(id);
    }
    localStorage.setItem("istanbul_visited", JSON.stringify(visitedIds));
    renderPlaces();
}

function openModal(place) {
    document.getElementById("modal-title").textContent = place.title;
    document.getElementById("modal-meta").textContent = `Önerilen Saat: ${place.bestTime}  |  Ortalama Süre: ${place.duration}`;
    document.getElementById("modal-desc").textContent = place.summary;
    document.getElementById("modal-tip").textContent = place.tip;
    modal.classList.remove("hidden");
}

closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
});

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.day;
        renderPlaces();
    });
});

// İlk yükleme
renderPlaces();