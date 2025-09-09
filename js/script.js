// ====== Tambah ke Keranjang ======
function addToCart(nama, harga, gambar, ukuran = "All Size") {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let produk = { nama: nama, harga: harga, gambar: gambar, ukuran: ukuran };
  cart.push(produk);

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(nama + " (" + ukuran + ") berhasil ditambahkan ke keranjang!");
}

// ====== Tampilkan Isi Keranjang di cart.html ======
function showCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartItems = document.getElementById("cart-items");
  let cartTotal = document.getElementById("cart-total");
  let total = 0;

  if (!cartItems || !cartTotal) return; // kalau bukan di cart.html

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Keranjang masih kosong.</p>";
    cartTotal.innerText = "0";
    return;
  }

  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    total += item.harga;

    let itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");
    itemDiv.innerHTML = `
            <img src="${item.gambar}" alt="${item.nama}">
            <div class="cart-info">
                <h4>${item.nama}</h4>
                <p>Ukuran: ${item.ukuran}</p>
                <p>Rp ${item.harga.toLocaleString()}</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${index})">Hapus</button>
        `;
    cartItems.appendChild(itemDiv);
  });

  cartTotal.innerText = total.toLocaleString();
}

// ====== Hapus Produk dari Keranjang ======
function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart(); // refresh tampilan
}

// ====== Tampilkan Ringkasan Pesanan di checkout.html ======
function showCheckout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let checkoutItems = document.getElementById("checkout-items");
  let checkoutTotal = document.getElementById("checkout-total");
  let total = 0;

  if (!checkoutItems || !checkoutTotal) return; // kalau bukan di checkout.html

  if (cart.length === 0) {
    checkoutItems.innerHTML = "<p>Keranjang kosong.</p>";
    checkoutTotal.innerText = "0";
    return;
  }

  checkoutItems.innerHTML = "";
  cart.forEach((item) => {
    total += item.harga;
    let div = document.createElement("div");
    div.innerHTML = `${
      item.nama
    } - Rp ${item.harga.toLocaleString()} (Ukuran: ${item.ukuran})`;
    checkoutItems.appendChild(div);
  });

  checkoutTotal.innerText = total.toLocaleString();
}

// ====== Proses Checkout ======
function checkoutOrder(event) {
  event.preventDefault();
  alert("Pesanan berhasil dibuat! Terima kasih sudah berbelanja di EONA 💕");
  localStorage.removeItem("cart"); // kosongkan keranjang
  window.location.href = "index.html"; // kembali ke beranda
}

// ====== Auto Load saat halaman dibuka ======
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("cart-items")) {
    showCart();
  }
  if (document.getElementById("checkout-items")) {
    showCheckout();
  }
});
