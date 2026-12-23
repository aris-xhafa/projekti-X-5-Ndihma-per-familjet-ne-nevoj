/* PRODUKTET DHE ÇMIMET */

let products = {
    food: {
        title: "🥫 Pako Ushqimore",
        items: [
            { name: "Oriz", price: 2.50, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400" },
            { name: "Miell", price: 3.00, image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=400" },
            { name: "Vaj", price: 2.00, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400" },
            { name: "Makarona", price: 1.50, image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400" },
            { name: "Sheqer", price: 1.50, image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400" },
            { name: "Fasule", price: 2.50, image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=400" }
        ]
    },
    hygiene: {
        title: "🧼 Pako Higjienike",
        items: [
            { name: "Sapun", price: 2.00, image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=400" },
            { name: "Shampon", price: 3.00, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400" },
            { name: "Pastë dhëmbësh", price: 2.00, image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400" },
            { name: "Detergjent", price: 3.00, image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400" },
            { name: "Peshqir", price: 2.00, image: "https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?w=400" }
        ]
    },
    school: {
        title: "📚 Pako Shkollore",
        items: [
            { name: "Fletore", price: 5.00, image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400" },
            { name: "Lapsa", price: 2.00, image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400" },
            { name: "Ngjyra", price: 4.00, image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400" },
            { name: "Çantë shkollore", price: 5.00, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400" },
            { name: "Stilolapsa", price: 2.00, image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400" }
        ]
    }
};

/* LOCALSTORAGE & VARG OBJEKTESH (CRUD) */

const STORAGE_KEY = "DORA_E_NDIHMES_RECORDS_V1";
let currentPackage = "food";
let editingRecordId = null;

const defaultRecords = [
    { id: "1", name: "Arben Krasniqi", packageType: "food", amount: 12.00, note: "Pako bazë ushqimore" },
    { id: "2", name: "Vjosa Hoxha", packageType: "school", amount: 16.00, note: "Materiale për fëmijë" }
];

let donationRecords = loadRecords();

function loadRecords() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [...defaultRecords];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [...defaultRecords];
    } catch {
        return [...defaultRecords];
    }
}

function saveRecords() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(donationRecords));
    } catch {
        // Ignorohet nëse storage është i bllokuar
    }
}

/* HAPJA E PAKOS (PA innerHTML) */

function showPackage(type) {
    currentPackage = products[type] ? type : "food";
    const selectedPackage = products[currentPackage];

    const modalTitle = document.getElementById("modalTitle");
    if (modalTitle) {
        modalTitle.textContent = selectedPackage.title;
    }

    const productList = document.getElementById("productList");
    if (!productList) return;

    productList.replaceChildren();

    selectedPackage.items.forEach(function (item, index) {
        const product = document.createElement("div");
        product.className = "product";

        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;

        const info = document.createElement("div");
        info.className = "product-info";

        const title = document.createElement("h3");
        title.textContent = item.name;

        const price = document.createElement("div");
        price.className = "product-price";
        price.textContent = item.price.toFixed(2) + " €";

        const quantityBox = document.createElement("div");
        quantityBox.className = "quantity";

        const btnMinus = document.createElement("button");
        btnMinus.type = "button";
        btnMinus.textContent = "−";
        btnMinus.addEventListener("click", function () {
            changeQuantity(index, -1);
        });

        const qtySpan = document.createElement("span");
        qtySpan.id = "quantity-" + index;
        qtySpan.textContent = "1";

        const btnPlus = document.createElement("button");
        btnPlus.type = "button";
        btnPlus.textContent = "+";
        btnPlus.addEventListener("click", function () {
            changeQuantity(index, 1);
        });

        quantityBox.append(btnMinus, qtySpan, btnPlus);
        info.append(title, price, quantityBox);
        product.append(img, info);
        productList.appendChild(product);
    });

    const modal = document.getElementById("packageModal");
    if (modal) {
        modal.style.display = "flex";
    }

    updateTotal();
}

/* NDRYSHIMI I SASISË */

function changeQuantity(index, change) {
    const quantityElement = document.getElementById("quantity-" + index);
    if (!quantityElement) return;

    let quantity = Number(quantityElement.textContent) + change;
    if (quantity < 0) quantity = 0;

    quantityElement.textContent = String(quantity);
    updateTotal();
}

/* LLOGARITJA E TOTALIT */

function getCurrentPackageTotal() {
    const selectedPackage = products[currentPackage] || products.food;
    let total = 0;

    selectedPackage.items.forEach(function (item, index) {
        const quantityElement = document.getElementById("quantity-" + index);
        if (quantityElement) {
            const quantity = Number(quantityElement.textContent) || 0;
            total += item.price * quantity;
        }
    });

    return total;
}

function updateTotal() {
    const total = getCurrentPackageTotal();
    const totalEl = document.getElementById("totalPrice");
    if (totalEl) {
        totalEl.textContent = total.toFixed(2) + " €";
    }
}

/* MBYLLJA E DRITARES */

function closePackage() {
    const modal = document.getElementById("packageModal");
    if (modal) {
        modal.style.display = "none";
    }
}

const packageModal = document.getElementById("packageModal");
if (packageModal) {
    packageModal.addEventListener("click", function (event) {
        if (event.target === this) {
            closePackage();
        }
    });
}

/* VALIDIMI & CRUD (SHTIM / NDRYSHIM / FSHIRJE) */

function validateDonationInput(name, amount) {
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
        return "Ju lutem shkruani emrin (të paktën 2 shkronja).";
    }
    if (!Number.isFinite(amount) || amount < 0) {
        return "Shuma e ndihmës duhet të jetë numër jo-negativ.";
    }
    return null;
}

function addOrUpdateRecord(name, packageType, amount, note) {
    if (editingRecordId) {
        donationRecords = donationRecords.map(function (rec) {
            if (rec.id === editingRecordId) {
                return { ...rec, name, packageType, amount, note };
            }
            return rec;
        });
        editingRecordId = null;
    } else {
        donationRecords.push({
            id: String(Date.now()),
            name,
            packageType,
            amount,
            note
        });
    }
    saveRecords();
    renderRecords();
}

function editRecord(id) {
    const rec = donationRecords.find(function (item) {
        return item.id === id;
    });
    if (!rec) return;

    const nameInput = document.getElementById("name");
    if (nameInput) {
        nameInput.value = rec.name;
        nameInput.focus();
    }
    currentPackage = products[rec.packageType] ? rec.packageType : "food";
    editingRecordId = id;

    const msgEl = document.getElementById("message");
    if (msgEl) {
        msgEl.textContent = "Duke ndryshuar regjistrimin për: " + rec.name;
    }
}

function deleteRecord(id) {
    donationRecords = donationRecords.filter(function (item) {
        return item.id !== id;
    });
    if (editingRecordId === id) {
        editingRecordId = null;
    }
    saveRecords();
    renderRecords();
}

/* KËRKIMI, FILTRI DHE STATISTIKAT */

function getFilteredRecords() {
    const searchVal = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
    const filterVal = document.getElementById("filterPackage")?.value || "all";

    return donationRecords.filter(function (rec) {
        const matchesName = rec.name.toLowerCase().includes(searchVal);
        const matchesPkg = filterVal === "all" || rec.packageType === filterVal;
        return matchesName && matchesPkg;
    });
}

function updateStats(list) {
    const countEl = document.getElementById("statsCount");
    const sumEl = document.getElementById("statsTotal");

    const totalAmount = list.reduce(function (acc, item) {
        return acc + (Number(item.amount) || 0);
    }, 0);

    if (countEl) countEl.textContent = String(list.length);
    if (sumEl) sumEl.textContent = totalAmount.toFixed(2) + " €";
}

function renderRecords() {
    const filtered = getFilteredRecords();
    updateStats(filtered);

    const container = document.getElementById("recordsList");
    if (!container) return;

    container.replaceChildren();

    filtered.forEach(function (rec) {
        const row = document.createElement("div");
        row.className = "record-item";

        const text = document.createElement("span");
        const pkgTitle = products[rec.packageType]?.title || rec.packageType;
        text.textContent = rec.name + " — " + pkgTitle + " (" + Number(rec.amount).toFixed(2) + " €)";

        const btnEdit = document.createElement("button");
        btnEdit.type = "button";
        btnEdit.textContent = "Ndrysho";
        btnEdit.addEventListener("click", function () {
            editRecord(rec.id);
        });

        const btnDelete = document.createElement("button");
        btnDelete.type = "button";
        btnDelete.textContent = "Fshi";
        btnDelete.addEventListener("click", function () {
            deleteRecord(rec.id);
        });

        row.append(text, btnEdit, btnDelete);
        container.appendChild(row);
    });
}

/* FORMULARI */

const donationForm = document.getElementById("donationForm");
if (donationForm) {
    donationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput = document.getElementById("name");
        const msgEl = document.getElementById("message");
        const name = nameInput ? nameInput.value : "";
        const total = getCurrentPackageTotal();
        const amount = total > 0 ? total : 10;

        const error = validateDonationInput(name, amount);
        if (error) {
            if (msgEl) msgEl.textContent = error;
            return;
        }

        const wasEditing = Boolean(editingRecordId);
        addOrUpdateRecord(name.trim(), currentPackage, amount, "Regjistruar nga formulari");

        if (msgEl) {
            msgEl.textContent = wasEditing
                ? "U përditësua regjistrimi për " + name.trim() + "."
                : "Faleminderit " + name.trim() + "! ❤️ Mesazhi juaj u pranua.";
        }

        this.reset();
    });
}

document.getElementById("searchInput")?.addEventListener("input", renderRecords);
document.getElementById("filterPackage")?.addEventListener("change", renderRecords);

document.addEventListener("DOMContentLoaded", function () {

