// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console. 
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

// Here the API used for geolocations is selected
// The following declaration is a 'mockup' that always works and returns a fixed position.
/* 
const GEOLOCATION_API = {
    getCurrentPosition(onsuccess) {
        onsuccess({
            "coords": {
                "latitude": 49.013790,
                "longitude": 8.390071,
                "altitude": null,
                "accuracy": 39,
                "altitudeAccuracy": null,
                "heading": null,
                "speed": null
            },
            "timestamp": 1775140116396
        });
    }
};


// This is the real API.
// If there are problems with it, comment out the line.
GEOLOCATION_API = navigator.geolocation;
*/

/**
 * TODO: 'updateLocation'
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
// ... your code here ...


function updateLocation() {
    const tlatitude = document.getElementById("input_tlatitude");
    const tlongitude = document.getElementById("input_tlongitude");
    const dlatitude = document.getElementById("input_dlatitude");
    const dlongitude = document.getElementById("input_dlongitude");

    if (tlatitude.value && tlongitude.value) {
        updatePage(tlatitude.value, tlongitude.value);

    } else if (dlatitude.value && dlongitude.value) {
        updatePage(dlatitude.value, dlongitude.value);

    } else {
        LocationHelper.findLocation((helper) => {
            tlatitude.value = helper.latitude;
            tlongitude.value = helper.longitude;
            dlatitude.value = helper.latitude;
            dlongitude.value = helper.longitude;

            updatePage(helper.latitude, helper.longitude);
        });
    }
}

function updatePage(latitude, longitude) {
    const mapManager = new MapManager();

    mapManager.initMap(latitude, longitude);
    const taglist_json = document.getElementById("map").getAttribute("data-tags");
    mapManager.updateMarkers(latitude, longitude, JSON.parse(taglist_json));

    document.getElementById("mapView").remove();
    document.querySelector("#map span").remove();
}

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", updateLocation);
