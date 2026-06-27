document.querySelector(".navbar").innerHTML = `

<a href="user-dashboard.html">
    Home
</a>

<a href="services.html">
    Services
</a>

<a href="my-bookings.html">
    My Bookings
</a>

<a href="helper-profile.html">
    Profile
</a>

<a href="stats.html">
    Statistics
</a>

<a href="reviews.html">
    Reviews
</a>

<button onclick="logout()">
    Logout
</button>

`;

function logout(){

    localStorage.removeItem(
        "loggedIn"
    );

    window.location.href =
        "login.html";

}