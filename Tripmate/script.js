/* =================================
   STEP 4
   CREATE TRIP
================================= */

function createTrip() {

    let destination =
        document.getElementById("destination").value;

    let days =
        document.getElementById("days").value;

    let people =
        document.getElementById("people").value;

    let travelType =
        document.getElementById("travelType").value;

    let budget =
        document.getElementById("budget").value;


    if (
        destination === "" ||
        days === "" ||
        people === ""
    ) {

        alert("Please fill all details");

        return;
    }


    localStorage.setItem(
        "destination",
        destination
    );

    localStorage.setItem(
        "days",
        days
    );

    localStorage.setItem(
        "people",
        people
    );

    localStorage.setItem(
        "travelType",
        travelType
    );

    localStorage.setItem(
        "budget",
        budget
    );


    window.location.href =
        "itinerary.html";
}


/* =================================
   STEP 5
   DISPLAY ITINERARY
================================= */

function displayItinerary() {

    let destination =
        localStorage.getItem("destination");

    let days =
        Number(localStorage.getItem("days"));

    let people =
        localStorage.getItem("people");

    let travelType =
        localStorage.getItem("travelType");


    if (!destination || !days) {

        return;
    }


    document.getElementById("tripHeading").innerHTML =
        destination +
        " | " +
        days +
        " Days | " +
        people +
        " People | " +
        travelType;


    let itinerary =
        document.getElementById("itinerary");


    itinerary.innerHTML = "";


    for (
        let i = 1;
        i <= days;
        i++
    ) {

        let activities = "";


        if (i === 1) {

            activities =
                "🚗 Arrival<br>" +
                "🏨 Hotel Check-in<br>" +
                "🌄 Local Sightseeing";

        }

        else if (i === 2) {

            activities =
                "🌳 Famous Tourist Places<br>" +
                "🍃 Nature Visit<br>" +
                "📸 Photography";

        }

        else {

            activities =
                "🏔️ Adventure Activities<br>" +
                "🛍️ Local Shopping<br>" +
                "🍴 Local Food";

        }


        itinerary.innerHTML += `

            <div class="day-card">

                <h3>
                    Day ${i}
                </h3>

                <p>
                    ${activities}
                </p>

            </div>

        `;
    }

}


/* =================================
   STEP 6
   BUDGET CALCULATOR
================================= */

function calculateBudget() {

    let people =
        Number(
            document.getElementById(
                "budgetPeople"
            ).value
        );


    let days =
        Number(
            document.getElementById(
                "budgetDays"
            ).value
        );


    let hotel =
        Number(
            document.getElementById(
                "hotel"
            ).value
        );


    let food =
        Number(
            document.getElementById(
                "food"
            ).value
        );


    let transport =
        Number(
            document.getElementById(
                "transport"
            ).value
        );


    let activities =
        Number(
            document.getElementById(
                "activities"
            ).value
        );


    let hotelTotal =
        hotel * (days - 1);


    let foodTotal =
        food * days * people;


    let total =
        hotelTotal +
        foodTotal +
        transport +
        activities;


    document.getElementById(
        "budgetResult"
    ).innerHTML = `

        <h2>💰 Trip Cost</h2>

        <br>

        <p>
            Hotel:
            ₹${hotelTotal}
        </p>

        <p>
            Food:
            ₹${foodTotal}
        </p>

        <p>
            Transportation:
            ₹${transport}
        </p>

        <p>
            Activities:
            ₹${activities}
        </p>

        <hr>

        <h2>
            Total:
            ₹${total}
        </h2>

        <br>

        <a href="booking.html">

            <button>
                Book This Trip
            </button>

        </a>

    `;
}


/* =================================
   STEP 7
   BOOK TRIP
================================= */

function bookTrip() {

    let name =
        document.getElementById(
            "bookingName"
        ).value;


    let email =
        document.getElementById(
            "bookingEmail"
        ).value;


    let phone =
        document.getElementById(
            "bookingPhone"
        ).value;


    let destination =
        document.getElementById(
            "bookingDestination"
        ).value;


    let date =
        document.getElementById(
            "travelDate"
        ).value;


    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        date === ""
    ) {

        alert(
            "Please fill all booking details"
        );

        return;
    }


    let trip = {

        name: name,

        email: email,

        phone: phone,

        destination: destination,

        date: date

    };


    let trips =
        JSON.parse(
            localStorage.getItem(
                "trips"
            )
        ) || [];


    trips.push(trip);


    localStorage.setItem(
        "trips",
        JSON.stringify(trips)
    );


    alert(
        "🎉 Trip booked successfully!"
    );


    window.location.href =
        "my-trips.html";
}


/* =================================
   STEP 8
   REGISTER
================================= */

function registerUser() {

    let username =
        document.getElementById(
            "username"
        ).value;


    let email =
        document.getElementById(
            "email"
        ).value;


    let password =
        document.getElementById(
            "password"
        ).value;


    if (
        username === "" ||
        email === "" ||
        password === ""
    ) {

        alert(
            "Please fill all details"
        );

        return;
    }


    localStorage.setItem(
        "username",
        username
    );


    localStorage.setItem(
        "email",
        email
    );


    alert(
        "Registration successful!"
    );


    window.location.href =
        "my-trips.html";
}


/* =================================
   STEP 9
   DISPLAY MY TRIPS
================================= */

function displayMyTrips() {

    let trips =
        JSON.parse(
            localStorage.getItem(
                "trips"
            )
        ) || [];


    let container =
        document.getElementById(
            "myTrips"
        );


    if (trips.length === 0) {

        container.innerHTML = `

            <div class="card">

                <h2>
                    No Trips Yet
                </h2>

                <p>
                    Start planning your first trip!
                </p>

                <br>

                <a href="trip-planner.html">

                    <button>
                        Plan a Trip
                    </button>

                </a>

            </div>

        `;

        return;
    }


    container.innerHTML = "";


    for (
        let i = 0;
        i < trips.length;
        i++
    ) {

        container.innerHTML += `

            <div class="day-card">

                <h2>
                    🧳 ${trips[i].destination}
                </h2>

                <br>

                <p>
                    <b>Name:</b>
                    ${trips[i].name}
                </p>

                <p>
                    <b>Email:</b>
                    ${trips[i].email}
                </p>

                <p>
                    <b>Phone:</b>
                    ${trips[i].phone}
                </p>

                <p>
                    <b>Travel Date:</b>
                    ${trips[i].date}
                </p>

            </div>

        `;
    }

}


/* =================================
   STEP 10
   CONTACT
================================= */

function sendMessage() {

    alert(
        "Thank you! Your message has been sent."
    );

}