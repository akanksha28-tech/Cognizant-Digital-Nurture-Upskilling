console.log("Welcome to the Community Portal");
window.onload = function () {
    alert("Page fully loaded");
    loadPreference();
    displayEvents(events);
};
class Event {
    constructor(name, category, date, seats = 0) {
        this.name = name;
        this.category = category;
        this.date = date;
        this.seats = seats;
    }
}
Event.prototype.checkAvailability = function () {
    return this.seats > 0
        ? "Seats Available"
        : "No Seats";
};
const events = [
    new Event(
        "Music Night",
        "Music",
        "2026-06-10",
        20
    ),
    new Event(
        "Cooking Workshop",
        "Workshop",
        "2026-07-15",
        10
    ),
    new Event(
        "Football Match",
        "Sports",
        "2026-08-01",
        15
    ),
    new Event(
        "Old Event",
        "Music",
        "2024-01-01",
        0
    )
];
events.push(
    new Event(
        "Dance Show",
        "Music",
        "2026-09-12",
        25
    )
);
const musicEvents =
    events.filter(event =>
        event.category === "Music"
    );

console.log("Music Events:", musicEvents);
const formattedEvents =
    events.map(event =>
        `Workshop on ${event.name}`
    );
console.log(formattedEvents);
const copiedEvents = [...events];
console.log(copiedEvents);
Object.entries(events[0]).forEach(([key, value]) => {

    console.log(`${key}: ${value}`);
});
const eventContainer =
    document.querySelector("#eventContainer");
function displayEvents(eventList){
    eventContainer.innerHTML = "";
    eventList.forEach(event => {
        if(event.seats <= 0){
            return;
        }
        const today =
            new Date().toISOString().split("T")[0];
        if(event.date < today){
            return;
        }
        const card =
            document.createElement("div");
        card.classList.add("eventCard");
        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>Category: ${event.category}</p>
            <p>Date: ${event.date}</p>
            <p>Seats Available: ${event.seats}</p>
            <p>${event.checkAvailability()}</p>
            <button
                onclick="registerUser('${event.name}')"
                class="cta-button">
                Register
            </button>
        `;
        eventContainer.appendChild(card);
    });
}
function addEvent(name, category, date, seats){
    events.push(
        new Event(name, category, date, seats)
    );
    displayEvents(events);
}
function registerUser(eventName){
    try{
        const event =
            events.find(e => e.name === eventName);
        if(event.seats <= 0){
            throw "No seats available";
        }
        event.seats--;
        alert(`Registered for ${eventName}`);
        displayEvents(events);
    }
    catch(error){
        console.log(error);
        alert(error);
    }
}
function filterEventsByCategory(
    category,
    callback
){
    const filtered =
        events.filter(event =>
            event.category === category
        );
    callback(filtered);
}
function registrationTracker(){
    let total = 0;
    return function(){
        total++;
        console.log(
            `Total Registrations: ${total}`
        );
    };
}
const countRegistration =
    registrationTracker();
const categoryFilter =
    document.querySelector("#categoryFilter");
categoryFilter.onchange = function(){
    const selected = this.value;
    localStorage.setItem(
        "preferredEvent",
        selected
    );
    if(selected === "All"){
        displayEvents(events);
    }
    else{
        filterEventsByCategory(
            selected,
            displayEvents
        );
    }
    showFee();
};
function loadPreference(){
    const saved =
        localStorage.getItem(
            "preferredEvent"
        );
    if(saved){
        categoryFilter.value = saved;
        categoryFilter.dispatchEvent(
            new Event("change")
        );
    }
}
function clearPreferences(){
    localStorage.clear();
    sessionStorage.clear();
    alert("Preferences Cleared");
}
function showFee(){
    const feeDisplay =
        document.querySelector("#feeDisplay");
    const value =
        categoryFilter.value;

    if(value === "Music"){
        feeDisplay.innerHTML =
            "Music Event Fee: ₹500";
    }
    else if(value === "Workshop"){

        feeDisplay.innerHTML =
            "Workshop Fee: ₹300";
    }
    else if(value === "Sports"){

        feeDisplay.innerHTML =
            "Sports Event Fee: ₹400";
    }
    else{

        feeDisplay.innerHTML = "";
    }
}

const searchInput =
    document.querySelector("#searchInput");


searchInput.addEventListener(
    "keydown",
    function(){

        const text =
            this.value.toLowerCase();

        const filtered =
            events.filter(event =>
                event.name
                .toLowerCase()
                .includes(text)
            );

        displayEvents(filtered);
    }
);

function validatePhone(){

    const phone =
        document.querySelector("#phone").value;

    if(phone.length !== 10){

        alert(
            "Phone number must contain 10 digits"
        );
    }
}
function countCharacters(){
    const feedback =
        document.querySelector("#feedback");
    const count =
        feedback.value.length;
    document.querySelector("#charCount")
        .innerHTML =
        `Characters: ${count}`;
}
function enlargeImage(image){
    image.style.width = "400px";
    image.style.height = "300px";
}
const form =
    document.querySelector("#registrationForm");
form.addEventListener(
    "submit",
    function(event){
        event.preventDefault();
        console.log(
            "Form Submission Started"
        );
        const name =
            form.elements["name"].value;
        const email =
            form.elements["email"].value;
        const selectedEvent =
            form.elements["event"].value;
        if(name === "" || email === ""){

            document.querySelector("#formError")
                .innerHTML =
                "All fields are required";

            return;
        }
        document.querySelector("#formError")
            .innerHTML = "";
        document.querySelector("#result")
            .innerHTML =
            `Thank you ${name} for registering!`;
        console.log(
            name,
            email,
            selectedEvent
        );
        countRegistration();
        submitRegistration({
            name,
            email,
            selectedEvent
        });
    }
);
function submitRegistration(userData){
    console.log(
        "Sending Data:",
        userData
    );
    document.querySelector("#result")
        .innerHTML =
        "Loading...";
    setTimeout(() => {
        fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                    "application/json"
                },
                body: JSON.stringify(userData)
            }
        )
        .then(response => response.json())
        .then(data => {
            console.log(data);
            document.querySelector("#result")
                .innerHTML =
                "Registration Successful";
        })
        .catch(error => {
            console.log(error);
            document.querySelector("#result")
                .innerHTML =
                "Registration Failed";
        });

    }, 2000);
}
async function fetchEvents(){
    try{
        const response =
            await fetch(
                "https://jsonplaceholder.typicode.com/posts"
            );
        const data =
            await response.json();
        console.log(
            "Fetched Events:",
            data
        );
    }
    catch(error){
        console.log(error);
    }
}
fetchEvents();
function videoReady(){
    alert("Video ready to play");
}
window.onbeforeunload = function(){
    return "Your form is not submitted!";
};
function findLocation(){
    if(navigator.geolocation){
        navigator.geolocation
            .getCurrentPosition(
                showPosition,
                showError,
                {
                    enableHighAccuracy: true,
                    timeout: 5000
                }
            );
    }
    else{
        alert(
            "Geolocation not supported"
        );
    }
}
function showPosition(position){
    document.querySelector("#location")
        .innerHTML =
        `Latitude:
         ${position.coords.latitude}
         Longitude:
         ${position.coords.longitude}`;
}
function showError(error){
    if(error.code === 1){
        alert(
            "Permission Denied"
        );
    }
    else if(error.code === 3){
        alert(
            "Request Timeout"
        );
    }
    else{
        alert(
            "Location Error"
        );
    }
}
$(document).ready(function(){
    $("#registerBtn").click(function(){
        $(".eventCard").fadeOut(500);
        $(".eventCard").fadeIn(500);
    });
});
console.log("Debugging Started");
function testDebug(){
    let message = "Debugging Mode";
    console.log(message);
    debugger;
}
testDebug();
console.log(
    "React and Vue help create reusable and faster UI components."
);