document.addEventListener("DOMContentLoaded", function () {
    const rooms = [
        { number: 101, capacity: 2 },
        { number: 102, capacity: 2 },
        { number: 201, capacity: 3 },
        { number: 202, capacity: 4 }
    ];

    const roomSelect = document.getElementById("room");
    rooms.forEach(room => {
        const option = document.createElement("option");
        option.value = room.number;
        option.textContent = `Room ${room.number} (Max ${room.capacity} guests)`;
        roomSelect.appendChild(option);
    });

    const bookingForm = document.getElementById("booking");

    bookingForm.addEventListener("submit", function (e) {
        e.preventDefault(); 

        const stayDate = new Date(document.getElementById("stay").value);
        const leaveDate = new Date(document.getElementById("leave").value);
        const guests = parseInt(document.getElementById("guests").value);
        const selectedRoom = document.getElementById("room").value;

        if (!stayDate || !leaveDate || !selectedRoom || guests < 1 || guests > 4) {
            alert("Please fill out all fields correctly.");
            return;
        }

        if (leaveDate <= stayDate) {
            alert("The leave date must be after the stay date.");
            return;
        }

        const selectedRoomInfo = rooms.find(room => room.number == selectedRoom);
        if (guests > selectedRoomInfo.capacity) {
            alert(`Room ${selectedRoom} can accommodate a maximum of ${selectedRoomInfo.capacity} guests.`);
            return;
        }

        alert("Booking successful!");
    });
});
