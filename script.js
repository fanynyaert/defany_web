
// DATA PRODUK
const products = [
    {
        id: 1,
        name: "Mesin Pencacah Rumput",
        price: 2500000,
        image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=500"
    },
    {
        id: 2,
        name: "Kaos Sablon",
        price: 125000,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 3,
        name: "Hiasan Dinding dari Besi",
        price: 250000,
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500"
    }
];

// KERANJANG
let cart = [];

// FORMAT RUPIAH
function formatRupiah(number) {
    return number.toLocaleString("id-ID");
}

// MENAMPILKAN PRODUK
function tampilProduk(data = products) {
    const container = document.getElementById("product-list");

    container.innerHTML = data.map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Rp ${formatRupiah(product.price)}</p>

            <button onclick="tambahKeranjang(${product.id})">
                Tambah ke Keranjang
            </button>
        </div>
    `).join("");
}

// TAMBAH PRODUK KE KERANJANG
function tambahKeranjang(id) {
    const product = products.find(p => p.id === id);
    const item = cart.find(p => p.id === id);

    if (item) {
        item.qty++;
    } else {
        cart.push({
            ...product,
            qty: 1
        });
    }

    tampilKeranjang();
}

// MENAMPILKAN KERANJANG
function tampilKeranjang() {
    const container = document.getElementById("cart-list");
    let total = 0;

    container.innerHTML = cart.map(item => {
        total += item.price * item.qty;

        return `
            <div class="cart-item">
                <h4>${item.name}</h4>

                <p>
                    Rp ${formatRupiah(item.price)}
                    x ${item.qty}
                </p>

                <button onclick="hapusItem(${item.id})">
                    Hapus
                </button>
            </div>
        `;
    }).join("");

    document.getElementById("total").textContent =
        formatRupiah(total);
}

// HAPUS PRODUK
function hapusItem(id) {
    cart = cart.filter(item => item.id !== id);
    tampilKeranjang();
}

// PENCARIAN PRODUK
function cariProduk() {
    const keyword = document
        .getElementById("search")
        .value.toLowerCase();

    const hasil = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    tampilProduk(hasil);
}

// CHECKOUT
function checkout() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    alert(
        "Checkout berhasil disimulasikan. Terima kasih sudah berbelanja!"
    );

    cart = [];
    tampilKeranjang();
}

// EVENT PENCARIAN
document.getElementById("search")
    .addEventListener("input", cariProduk);

// JALANKAN WEBSITE
tampilProduk();
tampilKeranjang();
