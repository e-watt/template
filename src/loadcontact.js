function loadContact() {
  const content = document.querySelector("div#content");

  const title = document.createElement("div");
  const h1 = document.createElement("h1");
  title.classList.add("title");
  h1.textContent = "Contact";
  title.appendChild(h1);

  const owner = document.createElement("div");
  const ownerName = document.createElement("h2");
  const ownerJob = document.createElement("p");
  const ownerPhone = document.createElement("p");
  const ownerEmail = document.createElement("p");
  ownerName.textContent = "Lorem";
  ownerJob.textContent = "Owner";
  ownerPhone.textContent = "+49 1722075728";
  ownerEmail.textContent = "something@somekindofservice.com";
  owner.classList.add("contact-item");
  ownerName.classList.add("name");
  ownerJob.classList.add("job");
  ownerPhone.classList.add("phone");
  ownerEmail.classList.add("email");
  owner.appendChild(ownerName);
  owner.appendChild(ownerJob

  );
  owner.appendChild(ownerPhone);
  owner.appendChild(ownerEmail);

  const chef = document.createElement("div");
  const chefName = document.createElement("h2");
  const chefJob = document.createElement("p");
  const chefPhone = document.createElement("p");
  const chefEmail = document.createElement("p");
  chefName.textContent = "John";
  chefJob.textContent = "Chef";
  chefPhone.textContent = "+49 1628284436";
  chefEmail.textContent = "somethingelse@somekindofservice.com";
  chef.classList.add("contact-item");
  chefName.classList.add("name");
  chefJob.classList.add("job");
  chefPhone.classList.add("phone");
  chefEmail.classList.add("email");
  chef.appendChild(chefName);
  chef.appendChild(chefJob

  );
  chef.appendChild(chefPhone);
  chef.appendChild(chefEmail);

  const reviews = document.createElement("div");
  const reviewsName = document.createElement("h2");
  const reviewsJob = document.createElement("p");
  const reviewsPhone = document.createElement("p");
  const reviewsEmail = document.createElement("p");
  reviewsName.textContent = "Matt";
  reviewsJob.textContent = "Reviews";
  reviewsPhone.textContent = "+49 17615931957";
  reviewsEmail.textContent = "completelysomethingelse@somekindofservice.com";
  reviews.classList.add("contact-item");
  reviewsName.classList.add("name");
  reviewsJob.classList.add("job");
  reviewsPhone.classList.add("phone");
  reviewsEmail.classList.add("email");
  reviews.appendChild(reviewsName);
  reviews.appendChild(reviewsJob

  );
  reviews.appendChild(reviewsPhone);
  reviews.appendChild(reviewsEmail);

  content.appendChild(title);
  content.appendChild(owner);
  content.appendChild(chef);
  content.appendChild(reviews);
}

export default loadContact;