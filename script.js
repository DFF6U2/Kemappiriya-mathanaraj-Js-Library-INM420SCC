// Initialize AOS
AOS.init({
  duration: 1000,
  once: true
});

// Initialize Glide.js slider
new Glide('.glide', {
  type: 'carousel',
  autoplay: 3000,
  perView: 1
}).mount();

// Initialize Leaflet map
let map = L.map('map').setView([7.8731, 80.7718], 7); // Center of Sri Lanka

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: 'Map data © OpenStreetMap contributors',
}).addTo(map);

// Add markers with images in popup
L.marker([7.9570, 80.7603]).addTo(map)
  .bindPopup("<b>Sigiriya Rock Fortress</b><br><img src='assets/Sigiriya.jpeg' width='150'>");

L.marker([6.9271, 79.8612]).addTo(map)
  .bindPopup("<b>Colombo City</b><br><img src='assets/colombo.jpg' width='150'>");

L.marker([6.0329, 80.2168]).addTo(map)
  .bindPopup("<b>Galle Fort</b><br><img src='assets/Galle.jpg' width='150'>");

L.marker([6.8406, 80.7488]).addTo(map)
  .bindPopup("<b>Ella</b><br><img src='assets/Ella.jpg' width='150'>");

L.marker([6.9700, 80.7823]).addTo(map)
  .bindPopup("<b>Nuwara Eliya</b><br><img src='assets/Nuwara Eliya.jpg' width='150'>");