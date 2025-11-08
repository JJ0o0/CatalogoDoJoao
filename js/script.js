let currentSearch = "name";
let productList = [];

async function onLoad() {
	const products = await getProducts();
	productList = products;

	updateProducts();
}

function sortList() {
	if (currentSearch === "name") {
		productList.sort((a, b) => a.title.localeCompare(b.title));
	} else if (currentSearch === "price") {
		productList.sort((a, b) => a.price - b.price);
	}
}

function togglePriceSearch(nextSearch) {
	currentSearch = nextSearch;

	const nameSearch = document.getElementById("name-search");
	const priceSearch = document.getElementById("price-search");

	if (currentSearch === "name") {
		nameSearch.style.display = "block";
		priceSearch.style.display = "none";
	} else if (currentSearch === "price") {
		priceSearch.style.display = "block";
		nameSearch.style.display = "none";
	}

	updateProducts();
}

function createProduct(info) {
	const items_div = document.getElementById("item-list");

	const item_div = document.createElement("div");
	const item_image = document.createElement("img");
	const item_name = document.createElement("h1");
	const item_price = document.createElement("h2");

	item_div.className = "item";
	item_image.src = info.image;
	item_name.textContent = info.title;
	item_price.textContent = `R$${info.price.toFixed(2)}`;

	item_div.appendChild(item_image);
	item_div.appendChild(item_name);
	item_div.appendChild(item_price);

	items_div.appendChild(item_div);
}

function removeProducts() {
	const items_div = document.getElementById("item-list");

	items_div.innerHTML = "";
}

function updateProducts() {
	removeProducts();
	sortList();

	const nameInput = document.getElementById("search-name");
	const priceInput = document.getElementById("search-price");

	let filtered = productList;
	if (currentSearch === "name" && nameInput.value.trim() !== "") {
		filtered = filtered.filter((p) =>
			p.title.toLowerCase().includes(nameInput.value.toLowerCase())
		);
	} else if (currentSearch === "price" && priceInput.value !== "") {
		filtered = filtered.filter((p) => p.price <= parseFloat(priceInput.value));
	}

	const items_div = document.getElementById("item-list");

	if (filtered.length === 0) {
		const msg = document.createElement("p");
		msg.textContent = "Não pode ser encontrado.";
		msg.style.color = "red";
		msg.style.fontWeight = "bold";

		items_div.appendChild(msg);
	} else {
		filtered.forEach(createProduct);
	}
}

async function getProducts() {
	const products = await fetch("https://fakestoreapi.com/products").then(
		(Response) => Response.json()
	);

	return products;
}
