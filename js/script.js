// Function to display car data from XML
function myFunction(xml) {
  'use strict';
  var xmlDoc = xml.responseXML;

  // Default namespace defined in the XML file
  var ns = "http://classics.com/cars";

  // Get all <Car> elements from the XML using namespace
  var cars = xmlDoc.getElementsByTagNameNS(ns, "Car");

  // Container in HTML where the car boxes will be added
  var container = document.getElementById("myList");
  container.innerHTML = ""; // Clear previous content before adding new ones

  // Loop through all cars in the XML
  for (var i = 0; i < cars.length; i++) {
    // Extract car details from each <Car> element
    var name = cars[i].getElementsByTagNameNS(ns, "Name")[0].textContent;
    var model = cars[i].getElementsByTagNameNS(ns, "Model")[0].textContent;
    var company = cars[i].getElementsByTagNameNS(ns, "Company")[0].textContent;
    var country = cars[i].getElementsByTagNameNS(ns, "Country")[0].textContent;
    var price = cars[i].getElementsByTagNameNS(ns, "Price")[0].textContent;
    var year = cars[i].getElementsByTagNameNS(ns, "Year")[0].textContent;

    // Get image path if available, otherwise use a default placeholder
    var imageTag = cars[i].getElementsByTagNameNS(ns, "Image")[0];
    var image = imageTag ? imageTag.textContent : "images/default.jpg";

    // Create a column for each car
    var col = document.createElement("div");
    col.className = "col-md-4 mb-3";

    // Fill the column with car information 
    col.innerHTML = `
      <div class="car p-3 border rounded-3 shadow-sm bg-light">
        <img src="${image}" alt="${name}" class="img-fluid mb-2 rounded-3">
        <h5 class="fw-bold">${name} (${year})</h5>
        <p><strong>Model:</strong> ${model}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Country:</strong> ${country}</p>
        <p><strong>Price:</strong> $${price}</p>
      </div>
    `;

    // Add the car box to the container
    container.appendChild(col);
  }
}

// Function to load the XML file using AJAX
function loadXMLDoc() {
  'use strict';
  var xmlhttp = new XMLHttpRequest();

  // When the request is complete and successful, run myFunction()
  xmlhttp.onreadystatechange = function() {
    if (this.readyState == 4 && this.status == 200) {
      myFunction(this);
    }
  };

  // Load the XML file from the resources folder
  xmlhttp.open("GET", "resources/car-list.xml", true);
  xmlhttp.send();
}

// Initialize event listeners after the page loads
function init(){
  'use strict';
  // Attach the click event to the button
  document.getElementById("Btn").addEventListener("click", loadXMLDoc);
}

// Run init() when the page has finished loading
window.onload = init;
