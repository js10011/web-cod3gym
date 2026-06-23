try {
    console.log(undefinedVar);
} catch (error) {
    console.error("An error occurred:", error.message);
}

function processData() {
    try {
        console.log("Processing data");
    } finally {
        console.log("Cleanup resources");
    }
}

processData();