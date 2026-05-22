//MAP Initoalize pannanum  defulat india center veikanum
 const map = L.map('map').setView([20.5937, 78.9629], 5);
 // openStreetMap tiles add pannuom
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
    maxZoom: 19,
    attribution: '© OpenStreetMap'
 }).addTo(map);

 let marker; //user loction marker 


 function getlocation() {
    const status = document.getElementById('status');

    if (!navigator.geolocation) {
        status.textContent = "Your browser does not support geolocation.";
    } else {
        status.textContent = "Locating...";
        navigator.geolocation.getCurrentPosition(success, error); 
    }
 }

 function success (position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    status.textContent = `Latitude: ${lat}, Longitude: ${lon}`;

    const status = document.getElementById('status');

    //MAP  view user location mathi zoom pannuvom

    map.setView([lat, lon], 15);

    //palaya marker remove pannitu puthusa oru marker veipom

    if (marker) map.removeLayer(marker);
    marker = L.marker([lat, lon]).addTo(map)
    .bindPopup("You are right here!")
    .openPopup();
 }

 function error() {
    status.textContent = "You've denied location access, so there is no signal.";
 }
 