function loadHome() {
  const content = document.querySelector("div#content");

  const title = document.createElement("div");
  const h1 = document.createElement("h1");
  title.classList.add("title");
  h1.textContent = "Lorem Restaurant"
  title.appendChild(h1);

  const text1 = document.createElement("div");
  text1.classList.add("text");
  text1.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

  const text2 = document.createElement("div");
  text2.classList.add("text");
  text2.textContent = "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

  content.appendChild(title);
  content.appendChild(text1);
  content.appendChild(text2);
}

export default loadHome;