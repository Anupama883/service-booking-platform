const bookingForm = document.getElementById("bookingForm");
const bookingList = document.getElementById("bookingList");

window.onload = function () {
  displayBookings();
};

bookingForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;

  const booking = {
    name,
    phone,
    service,
    date,
  };

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookings.push(booking);

  localStorage.setItem("bookings", JSON.stringify(bookings));
  displayBookings();

  bookingForm.reset();

  alert("Booking Successful!");
});

function displayBookings() {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookingList.innerHTML = "";

  bookings.forEach((booking, index) => {
    bookingList.innerHTML += `
      <div class="booking-item">
        <h3>${booking.service}</h3>
        <p>Name: ${booking.name}</p>
        <p>Phone: ${booking.phone}</p>
        <p>Date: ${booking.date}</p>
        <button onclick="deleteBooking(${index})">Delete</button>
      </div>
    `;
  });
}
function deleteBooking(index) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookings.splice(index, 1);

  localStorage.setItem("bookings", JSON.stringify(bookings));

  displayBookings();
}

function scrollToBooking() {
  document.getElementById("booking").scrollIntoView({
    behavior: "smooth",
  });
}

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Login Feature Added Successfully!");
});