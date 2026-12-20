
/* PRODUKTET DHE ÇMIMET */

let products = {

    food: {
        title: "🥫 Pako Ushqimore",
        items: [
            {
                name: "Oriz",
                price: 2.50,
                image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400"
            },
            {
                name: "Miell",
                price: 3.00,
                image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=400"
            },
            {
                name: "Vaj",
                price: 2.00,
                image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400"
            },
            {
                name: "Makarona",
                price: 1.50,
                image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400"
            },
            {
                name: "Sheqer",
                price: 1.50,
                image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400"
            },
            {
                name: "Fasule",
                price: 2.50,
                image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=400"
            }
        ]
    },

    hygiene: {
        title: "🧼 Pako Higjienike",
        items: [
            {
                name: "Sapun",
                price: 2.00,
                image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=400"
            },
            {
                name: "Shampon",
                price: 3.00,
                image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400"
            },
            {
                name: "Pastë dhëmbësh",
                price: 2.00,
                image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400"
            },
            {
                name: "Detergjent",
                price: 3.00,
                image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400"
            },
            {
                name: "Peshqir",
                price: 2.00,
                image: "https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?w=400"
            }
        ]
    },

    school: {
        title: "📚 Pako Shkollore",
        items: [
            {
                name: "Fletore",
                price: 5.00,
                image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400"
            },
            {
                name: "Lapsa",
                price: 2.00,
                image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400"
            },
            {
                name: "Ngjyra",
                price: 4.00,
                image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400"
            },
            {
                name: "Çantë shkollore",
                price: 5.00,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
            },
            {
                name: "Stilolapsa",
                price: 2.00,
                image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400"
            }
        ]
    }

};


/* HAPJA E PAKOS */

function showPackage(type) {

    let selectedPackage = products[type];

    document.getElementById("modalTitle").innerText =
        selectedPackage.title;

    let productList = document.getElementById("productList");

    productList.innerHTML = "";

    selectedPackage.items.forEach(function(item, index) {

        let product = document.createElement("div");

        product.className = "product";

        product.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="product-info">

                <h3>${item.name}</h3>

                <div class="product-price">
                    ${item.price.toFixed(2)} €
                </div>

                <div class="quantity">

                    <button onclick="changeQuantity(${index}, -1)">
                        −
                    </button>

                    <span id="quantity-${index}">1</span>

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                </div>

            </div>
        `;

        productList.appendChild(product);

    });

    document.getElementById("packageModal").style.display = "flex";

    updateTotal();

}


/* NDRYSHIMI I SASISE */

let currentPackage = "food";

function changeQuantity(index, change) {

    let quantityElement =
        document.getElementById("quantity-" + index);

    let quantity = Number(quantityElement.innerText);

    quantity = quantity + change;

    if (quantity < 0) {
        quantity = 0;
    }

    quantityElement.innerText = quantity;

    updateTotal();

}


/* LLOGARITJA E TOTALIT */

function updateTotal() {

    let total = 0;

    let selectedPackage = products[
        document.getElementById("modalTitle").innerText === "🥫 Pako Ushqimore"
        ? "food"
        : document.getElementById("modalTitle").innerText === "🧼 Pako Higjienike"
        ? "hygiene"
        : "school"
    ];

    selectedPackage.items.forEach(function(item, index) {

        let quantityElement =
            document.getElementById("quantity-" + index);

        if (quantityElement) {

            let quantity = Number(quantityElement.innerText);

            total = total + item.price * quantity;

        }

    });

    document.getElementById("totalPrice").innerText =
        total.toFixed(2) + " €";

}


/* MBYLLJA E Dritares */

function closePackage() {

    document.getElementById("packageModal").style.display = "none";

}


/* MBYLLJA KUR KLIKOJMË JASHTË */

document.getElementById("packageModal").addEventListener(
    "click",
    function(event) {

        if (event.target === this) {
            closePackage();
        }

    }
);


/* FORMULARI */

document.getElementById("donationForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value;

        document.getElementById("message").innerText =
            "Faleminderit " + name +
            "! ❤️ Mesazhi juaj u pranua.";

        this.reset();

    }
);
