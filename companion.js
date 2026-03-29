// ES Modules (NodeJS or browser with bundler)
import { ApiClient } from "vtubestudio";
import * as fs from 'node:fs/promises';

function setAuthToken(authenticationToken) {
    console.log("Trying to store the auth token");
    fs.writeFileSync("./authToken.txt", authenticationToken, {
        encoding: "utf-8",
    });

}

function getAuthToken() {
    console.log("Trying to retrieve the auth token");
    return fs.readFileSync("./authToken.txt", "utf-8");
}

const options = {
    authTokenGetter: getAuthToken,
    authTokenSetter: setAuthToken,
    pluginName: "Bitfocus Companion",
    pluginDeveloper: "blue-belle",
};

const apiClient = new ApiClient(options);




// Promise callbacks
function loadModel() {
console.log("Trying to load a model");

apiClient
.modelLoad({ modelID: "73073516276c46618b5beebdc32fe4a9" })
.then((response) => {
    console.log("Successfully loaded model:", response.modelID);
})
.catch((e) => {
    console.error("Failed to load model:", e.errorID, e.message);
});
}

// Load a model after 8 seconds
setTimeout(loadModel, 8000);

