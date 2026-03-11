var xhr = new XMLHttpRequest();

xhr.open("GET", "rockbands.json");

xhr.send();

var rockbandsData;

xhr.onreadystatechange = function () {

    if (xhr.readyState == 4 && xhr.status == 200) {

        rockbandsData = JSON.parse(xhr.responseText);

        var bandsDropdown = document.getElementById("bands");

        for (var band in rockbandsData) {

            var option = document.createElement("option");

            option.text = band;

            option.value = band;

            bandsDropdown.appendChild(option);
        }
    }
};


document.getElementById("bands").onchange = function () {

    var selectedBand = this.value;

    var artistsDropdown = document.getElementById("artists");

    artistsDropdown.length = 0;

    var artists = rockbandsData[selectedBand];

    for (var i = 0; i < artists.length; i++) {

        var option = document.createElement("option");

        option.text = artists[i].name;

        option.value = artists[i].link;

        artistsDropdown.appendChild(option);
    }
};


document.getElementById("artists").onchange = function () {

    var url = this.value;

    if (url != "") {

        window.open(url);

    }

};