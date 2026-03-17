// Minimal demo script for cart and search
(function(){
  // ---- Cart logic ----
  function getCart() {
    try { return JSON.parse(localStorage.getItem('cart')||'{}'); } catch(e){ return {}; }
  }
  function saveCart(cart){ localStorage.setItem('cart', JSON.stringify(cart)); }
  function updateCartCount(){
    var cart = getCart();
    var count = Object.values(cart).reduce(function(s,n){return s+Number(n);},0);
    var els = document.querySelectorAll('#cart-count, #cartCount');
    els.forEach(function(el){ el.textContent = count; });
  }
  window.addToCart = function(name){
    var cart = getCart();
    cart[name] = (cart[name]||0)+1;
    saveCart(cart);
    updateCartCount();
    alert(name + ' added to cart');
  };

  // initialize cart count on load
  document.addEventListener('DOMContentLoaded', function(){ updateCartCount(); });

  // ---- Products + search for new.html ----
  var products = [
    {id:1,name:'Rice',price:50,category:'grains'},
    {id:2,name:'Dal',price:120,category:'grains'},
    {id:3,name:'Cooking Oil',price:150,category:'oils'},
    {id:4,name:'Spices',price:40,category:'spices'},
    {id:5,name:'Apple',price:80,category:'fruits'},
    {id:6,name:'Milk',price:45,category:'dairy'}
  ];

  function renderProducts(list){
    var grid = document.getElementById('productsGrid');
    if(!grid) return;
    grid.innerHTML = '';
    list.forEach(function(p){
      var card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = '<h3>'+p.name+'</h3><p>₹'+p.price+'</p><button onclick="addToCart(\''+p.name+'\')">Add to Cart</button>';
      grid.appendChild(card);
    });
  }

  // simple query helper
  function getQueryParam(name){
    var params = new URLSearchParams(window.location.search);
    return params.get(name) || '';
  }

  // connect search input (works on new.html and raj.html via redirect)
  document.addEventListener('DOMContentLoaded', function(){
    var searchInput = document.querySelector('#searchInput');
    var searchBtn = document.querySelector('.search-btn') || document.querySelector('#searchForm button');
    // If on new.html, render products and apply query
    if(document.getElementById('productsGrid')){
      renderProducts(products);
      var q = getQueryParam('q');
      if(q && searchInput){ searchInput.value = q; filterByQuery(q); }
    }

    function filterByQuery(q){
      q = (q||'').toLowerCase();
      var filtered = products.filter(function(p){ return p.name.toLowerCase().indexOf(q) !== -1 || p.category.toLowerCase().indexOf(q) !== -1; });
      renderProducts(filtered.length?filtered:products);
    }

    if(searchBtn && searchInput){
      searchBtn.addEventListener('click', function(e){
        e.preventDefault();
        var q = searchInput.value.trim();
        if(!q) return;
        // if we're on raj.html, submit form will redirect already; otherwise navigate to new.html
        if(window.location.pathname.endsWith('raj.html')){
          // allow form handler in raj.html to handle
          return;
        }
        // update UI on new.html
        if(document.getElementById('productsGrid')){
          filterByQuery(q);
          return;
        }
        window.location.href = 'new.html?q=' + encodeURIComponent(q);
      });
    }
  });
})();
