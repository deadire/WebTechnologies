const grid = document.getElementById('productGrid');

async function showProducts() {
  try {
    const products = await loadProducts();
    grid.innerHTML = products.map(p => `
      <div class="col">
        <div class="card h-100 product-card">
          <a href="${p.link}"><img src="${p.image}" class="card-img-top" alt="${p.name}"></a>
          <div class="card-body d-flex flex-column">
            <a class="product-title mb-2" href="${p.link}">${p.name}</a>
            <div class="mt-auto mb-3">${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}<span class="price-new">${formatPrice(p.price)}</span></div>
            <button class="btn btn-accent w-100" type="button" data-add="${p.id}"><i class="bi bi-bag"></i> Add to Cart</button>
          </div>
        </div>
      </div>`).join('');
  } catch (error) {
    grid.innerHTML = '<p class="text-danger">Could not load products. Please try again later.</p>';
  }
}

showProducts();
