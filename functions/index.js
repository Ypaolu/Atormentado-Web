const { onRequest } = require("firebase-functions/v2/https");
const app = require("./app");

exports.api = onRequest({ 
    //cpu: 1, 
    memory: "256Mi",
    region: "us-central1"
}, app);