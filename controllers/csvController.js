const csv = require("csv-parser");
const fs = require("fs");

exports.loadCSV = function (path) {
    return new Promise(resolve => {
        const rows = [];
        fs.createReadStream(path)
            .pipe(csv())
            .on("data", row => rows.push(row))
            .on("end", () => resolve(rows));
    });
};
