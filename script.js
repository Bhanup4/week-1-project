document.addEventListener("DOMContentLoaded", function () {
    const rooms = [];

    for (let i = 1; i <= 50; i++) {
        let capacity = (i % 5 === 0) ? 2 : 4;
        rooms.push({ number: i, capacity });
    }

    const roomSelect = document.getElementById("room");
    rooms.forEach(room => {
        const option = document.createElement("option");
        option.value = room.number;
        option.textContent = `Room ${room.number} (Max ${room.capacity} guests)`;
        roomSelect.appendChild(option);
    });

    const today = new Date().toISOString().split("T")[0];
    document.getElementById("stay").setAttribute("min", today);
    document.getElementById("leave").setAttribute("min", today);

    document.getElementById("stay").addEventListener("change", function () {
        const stayDate = this.value;
        document.getElementById("leave").setAttribute("min", stayDate);
    });

    const bookingForm = document.getElementById("booking");

    bookingForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const stayDate = new Date(document.getElementById("stay").value);
        const leaveDate = new Date(document.getElementById("leave").value);
        const guests = parseInt(document.getElementById("guests").value);
        const selectedRoom = document.getElementById("room").value;

        if (!stayDate || !leaveDate || !selectedRoom || guests < 1 || guests > 4) {
            alert("ALERT! Please fill out all fields correctly.");
            return;
        }

        if (leaveDate <= stayDate) {
            alert("ALERT! The leave date must be after the stay date.");
            return;
        }

        const selectedRoomInfo = rooms.find(room => room.number == selectedRoom);
        if (guests > selectedRoomInfo.capacity) {
            alert(`⚠️ Room ${selectedRoom} can accommodate a maximum of ${selectedRoomInfo.capacity} guests.`);
            return;
        }

        alert(`🎉 Booking successful!
    Room: ${selectedRoom}
    Guests: ${guests}
    From: ${stayDate.toDateString()}
    To: ${leaveDate.toDateString()}`);

        bookingForm.reset();
        roomSelect.selectedIndex = 0;
    });
});

const modal = document.getElementById("serviceModal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const closeBtn = document.querySelector(".close-btn");
const bookBtn = document.getElementById("bookServiceBtn");

const serviceDetails = {
  pool: {
    title: "Swimming Pool",
    img: "pool.jpg",
    desc: "Relax and refresh in our luxurious infinity pool with stunning views."
  },
  dining: {
    title: "Fine Dining",
    img: "dining.jpg",
    desc: "Enjoy world-class cuisine prepared by top chefs from around the globe."
  },
  spa: {
    title: "Spa & Wellness",
    img: "spa.jpg",
    desc: "Indulge in relaxing spa therapies and rejuvenating wellness treatments."
  },
  pickup: {
    title: "Airport Pickup",
    img: "pickup.jpg",
    desc: "We provide 24/7 airport shuttle service for your convenience."
  }
};

document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    const service = card.dataset.service;
    modalImg.src = serviceDetails[service].img;
    modalTitle.textContent = serviceDetails[service].title;
    modalDesc.textContent = serviceDetails[service].desc;
    modal.style.display = "flex";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

bookBtn.addEventListener("click", () => {
  alert("✅ Service booked successfully!");
  modal.style.display = "none";
});