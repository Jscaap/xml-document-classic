function myFunction(xml) {
	'use strict';
  var x, i, xmlDoc, txt;
  xmlDoc = xml.responseXML;
  txt = "";
  x = xmlDoc.getElementsByTagName("Name");
  for (i = 0; i< x.length; i++) {
    txt += x[i].childNodes[0].nodeValue + "<br>";
  }
  document.getElementById("myList").innerHTML = txt;
}

function loadXMLDoc() {
	'use strict';
  var xmlhttp = new XMLHttpRequest();
  xmlhttp.onreadystatechange = function() {
    if (this.readyState == 4 && this.status == 200) {
      myFunction(this);
    }
  };
  xmlhttp.open("GET", "resources/car-list.xml", true);
  xmlhttp.send();
}

function init(){
	'use strict';
	document.getElementById("Btn").addEventListener("click", loadXMLDoc);
}

window.onload = init;