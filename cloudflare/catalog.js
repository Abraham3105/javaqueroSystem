const statusMessage = document.getElementById("catalog-status");
const catalog = document.getElementById("products-list");
const endpoint = new URL("https://nepqayipscvqbiwqcdoi.supabase.co/rest/v1/JV_PRODUCTO_TB");
endpoint.searchParams.set("select", "nombre,origen,proceso,puntaje_sca,notas,presentacion,precio_usd,precio_crc,imagen");
endpoint.searchParams.set("activo", "eq.true");
endpoint.searchParams.set("order", "nombre,id");

function element(tag, classes, text) {
  const node = document.createElement(tag);
  node.className = classes;
  if (text !== undefined) node.textContent = text;
  return node;
}

function productCard(product) {
  const card = element("article", "coffee-card");
  const figure = element("div", "coffee-card-image");
  const image = element("img", "");
  const imageUrl = new URL(product.imagen || "/img/hero-espresso.jpg", location.origin);
  image.src = imageUrl.protocol === "https:" || imageUrl.origin === location.origin
    ? imageUrl.href : "/img/hero-espresso.jpg";
  image.alt = product.nombre;
  image.loading = "lazy";
  figure.append(image,
    element("span", "coffee-score", `SCA ${Number(product.puntaje_sca).toFixed(1)}`),
    element("span", "coffee-process", product.proceso));
  const body = element("div", "coffee-card-body");
  const name = element("div", "coffee-card-name");
  name.append(element("h3", "", product.nombre), element("p", "coffee-origin", product.origen));
  const prices = element("div", "coffee-prices");
  const usd = element("strong", "", `$${Number(product.precio_usd).toFixed(2)} `);
  usd.append(element("small", "", "USD"));
  prices.append(usd, element("span", "", `₡${Number(product.precio_crc).toLocaleString("en-US")} CRC`));
  const profile = element("div", "coffee-profile");
  profile.append(element("h4", "", "Perfil sensorial"), element("p", "", (product.notas || []).join(" · ")));
  const presentation = element("p", "coffee-presentation", product.presentacion);
  presentation.append(element("span", "", "Grano o molido"));
  const order = element("a", "coffee-order", "Pedir por WhatsApp");
  order.href = waLink(`Hola Javaquero, quiero pedir el café ${product.nombre} (${product.presentacion}).`);
  order.target = "_blank";
  order.rel = "noopener noreferrer";
  body.append(name, prices, profile, presentation, order);
  card.append(figure, body);
  return card;
}
async function loadCatalog() {
  try {
    const response = await fetch(endpoint, {
      headers: { apikey: "sb_publishable_8sgzdN6EOjBw1ZSuwoXRaw_dG6yvIok" },
      cache: "no-store"
    });
    if (!response.ok) throw new Error("No se pudo consultar el catálogo.");
    const products = await response.json();
    catalog.replaceChildren(...products.map(productCard));
    statusMessage.textContent = products.length ? "" : "Por el momento no hay cafés disponibles.";
  } catch {
    statusMessage.textContent = "El catálogo no está disponible en este momento. Puedes consultarnos por WhatsApp.";
  }
}

loadCatalog();

