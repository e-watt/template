function loadMenu() {
  const content = document.querySelector("div#content");

  const title = document.createElement("div");
  const h1 = document.createElement("h1");
  title.classList.add("title");
  h1.textContent = "Menu";
  title.appendChild(h1);

  const lorem = document.createElement("div");
  const loremTitle = document.createElement("h2");
  const loremDesc = document.createElement("p");
  const loremPrice = document.createElement("p");
  lorem.classList.add("menu-item");
  loremTitle.classList.add("menu-item-title");
  loremDesc.classList.add("menu-item-description");
  loremPrice.classList.add("menu-item-price");
  loremTitle.textContent = "Lorem";
  loremDesc.textContent = "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus.";
  loremPrice.textContent = "$14.35";
  lorem.appendChild(loremTitle);
  lorem.appendChild(loremDesc);
  lorem.appendChild(loremPrice);

  const ipsum = document.createElement("div");
  const ipsumTitle = document.createElement("h2");
  const ipsumDesc = document.createElement("p");
  const ipsumPrice = document.createElement("p");
  ipsum.classList.add("menu-item");
  ipsumTitle.classList.add("menu-item-title");
  ipsumDesc.classList.add("menu-item-description");
  ipsumPrice.classList.add("menu-item-price");
  ipsumTitle.textContent = "Ipsum";
  ipsumDesc.textContent = "Ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus.";
  ipsumPrice.textContent = "$14.35";
  ipsum.appendChild(ipsumTitle);
  ipsum.appendChild(ipsumDesc);
  ipsum.appendChild(ipsumPrice);

  const dolor = document.createElement("div");
  const dolorTitle = document.createElement("h2");
  const dolorDesc = document.createElement("p");
  const dolorPrice = document.createElement("p");
  dolor.classList.add("menu-item");
  dolorTitle.classList.add("menu-item-title");
  dolorDesc.classList.add("menu-item-description");
  dolorPrice.classList.add("menu-item-price");
  dolorTitle.textContent = "Dolor";
  dolorDesc.textContent = "Dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus.";
  dolorPrice.textContent = "$14.35";
  dolor.appendChild(dolorTitle);
  dolor.appendChild(dolorDesc);
  dolor.appendChild(dolorPrice);

  const sit = document.createElement("div");
  const sitTitle = document.createElement("h2");
  const sitDesc = document.createElement("p");
  const sitPrice = document.createElement("p");
  sit.classList.add("menu-item");
  sitTitle.classList.add("menu-item-title");
  sitDesc.classList.add("menu-item-description");
  sitPrice.classList.add("menu-item-price");
  sitTitle.textContent = "Sit";
  sitDesc.textContent = "Sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus.";
  sitPrice.textContent = "$14.35";
  sit.appendChild(sitTitle);
  sit.appendChild(sitDesc);
  sit.appendChild(sitPrice);

  const amet = document.createElement("div");
  const ametTitle = document.createElement("h2");
  const ametDesc = document.createElement("p");
  const ametPrice = document.createElement("p");
  amet.classList.add("menu-item");
  ametTitle.classList.add("menu-item-title");
  ametDesc.classList.add("menu-item-description");
  ametPrice.classList.add("menu-item-price");
  ametTitle.textContent = "Amet";
  ametDesc.textContent = "Amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus.";
  ametPrice.textContent = "$14.35";
  amet.appendChild(ametTitle);
  amet.appendChild(ametDesc);
  amet.appendChild(ametPrice);

  content.appendChild(title);
  content.appendChild(lorem);
  content.appendChild(ipsum);
  content.appendChild(dolor);
  content.appendChild(sit);
  content.appendChild(amet);
}

export default loadMenu;