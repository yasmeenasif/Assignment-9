const contactList = document.getElementById("contactList");
const addBtn = document.getElementById("addContact");

// 🧑‍🤝‍🧑 Default contacts with photos
let contacts = [
  {
    id: 1,
    name: "Alice Johnson",
    phone: "9876543210",
    photo: "https://randomuser.me/api/portraits/women/1.jpg"
  },
  {
    id: 2,
    name: "Bob Smith",
    phone: "9123456789",
    photo: "https://randomuser.me/api/portraits/men/2.jpg"
  },
  {
    id: 3,
    name: "Catherine Lee",
    phone: "9998887776",
    photo: "https://randomuser.me/api/portraits/women/3.jpg"
  },
  {
    id: 4,
    name: "David Miller",
    phone: "9090909090",
    photo: "https://randomuser.me/api/portraits/men/4.jpg"
  },
  {
    id: 5,
    name: "Ella Brown",
    phone: "9801234567",
    photo: "https://randomuser.me/api/portraits/women/5.jpg"
  }
];

// ✅ Display contacts
function displayContacts() {
  contactList.innerHTML = "";
  contacts.forEach(contact => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="contact-info">
        <img src="${contact.photo}" alt="${contact.name}">
        <div>
          <strong>${contact.name}</strong><br>
          <span>${contact.phone}</span>
        </div>
      </div>
      <button onclick="deleteContact(${contact.id})">Delete</button>
    `;
    contactList.appendChild(li);
  });
}

// ✅ Add a new contact
addBtn.addEventListener("click", () => {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const photo = document.getElementById("photo").value || "https://via.placeholder.com/50";

  if (!name || !phone) return alert("Please fill in all fields");

  const newContact = {
    id: contacts.length ? contacts[contacts.length - 1].id + 1 : 1,
    name,
    phone,
    photo
  };

  contacts.push(newContact);
  displayContacts();

  // clear input fields
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("photo").value = "";
});

// ✅ Delete a contact
function deleteContact(id) {
  contacts = contacts.filter(contact => contact.id !== id);
  displayContacts();
}

// Initial display
displayContacts();
