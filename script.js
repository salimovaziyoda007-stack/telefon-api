const container = document.getElementById('container');
const searchInput = document.getElementById('searchInput');

const USD_TO_UZS = 12800; // 1 dollar = 12 800 so'm
let allProducts = [];

// 1. DummyJSON API'dan faqat "smartphones" kategoriyasini olish
fetch('https://dummyjson.com/products/category/smartphones')
  .then(res => res.json())
  .then(data => {
    console.log('API dan kelgan ma\'lumot:', data);

    allProducts = data.products;
    renderProducts(allProducts);
  })
  .catch(error => {
    console.error('Xatolik yuz berdi:', error);
    container.innerHTML = '<p class="col-span-full text-center text-red-500 font-medium">Ma\'lumotlarni yuklashda xatolik yuz berdi.</p>';
  });

// Narxni chiroyli so'm formatiga o'tkazish
function formatPriceUZS(priceInUsd) {
  const priceInUzs = Math.round(priceInUsd * USD_TO_UZS);
  return priceInUzs.toLocaleString('ru-RU') + " so'm";
}

// 2. Mahsulotlarni sahifaga chizish
function renderProducts(products) {
  container.innerHTML = '';

  if (products.length === 0) {
    container.innerHTML = '<p class="col-span-full text-center text-slate-500">Hech narsa topilmadi 😕</p>';
    return;
  }

  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col';

    card.innerHTML = `
      <div class="relative bg-slate-50">
        <img 
          src="${product.thumbnail}" 
          alt="${product.title}" 
          class="w-full h-48 object-contain p-3"
        >
        <span class="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
          -${Math.round(product.discountPercentage)}%
        </span>
      </div>

      <div class="p-5 flex flex-col flex-grow">
        <span class="text-xs font-semibold uppercase tracking-wide text-indigo-500 mb-1">
          ${product.brand || product.category}
        </span>
        <h3 class="text-base font-bold text-slate-900 mb-2 line-clamp-1">
          ${product.title}
        </h3>
        <p class="text-sm text-slate-500 mb-4 line-clamp-2">
          ${product.description}
        </p>

        <div class="mt-auto flex items-center justify-between pt-3 border-t border-slate-100">
          <span class="text-lg font-bold text-slate-900">${formatPriceUZS(product.price)}</span>
          <span class="text-sm font-medium text-amber-500">⭐ ${product.rating}</span>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

// 3. Qidiruv ishlashi
searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = allProducts.filter(product =>
    product.title.toLowerCase().includes(query) ||
    (product.brand && product.brand.toLowerCase().includes(query))
  );
  renderProducts(filtered);
});