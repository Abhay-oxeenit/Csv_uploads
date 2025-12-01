const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
const fastcsv = require("fast-csv");
const db = require("./config/db");
const path = require("path");

const app = express();
app.use(express.static("public"));
// increase JSON limit slightly in case large tables are saved
app.use(express.json({ limit: "20mb" }));

if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
if (!fs.existsSync("output")) fs.mkdirSync("output");

const upload = multer({ dest: "uploads/" });

function normalizeHeader(header) {
    if (!header) return "";
    return header.toString()
        .normalize("NFKC")
        .replace(/[\uFEFF\u200B-\u200D\u2060]/g, "")
        .replace(/\u00A0/g, " ")
        .replace(/[⁄]/g, "/")
        .trim()
        .replace(/\s+/g, " ");
}

function normalizeRow(row) {
    const normalized = {};
    for (const key in row) {
        const newKey = normalizeHeader(key);
        normalized[newKey] = row[key] ? row[key].toString().trim() : "";
    }
    return normalized;
}

function loadCSVRows(pathToFile) {
    return new Promise((resolve, reject) => {
        const rows = [];
        fs.createReadStream(pathToFile)
            .pipe(csv())
            .on("data", (row) => rows.push(normalizeRow(row)))
            .on("end", () => resolve(rows))
            .on("error", (err) => reject(err));
    });
}

const MASTER_COLS = [
    "Owner","Shipment Created Date/Time","Planned PickUp Date","LinkEx SO","IBLoadID",
    "Trailer","Shipment ID","Shipment Service Option","TCN","Piece Count of TCN","Weight of TCN",
    "Is Hazmat","Origin Name","Origin Addr1","Origin Addr2","Origin City","Origin State","Origin Zip",
    "Origin Ctry","Dest Name","Dest Addr1","Dest Addr2","Dest City","Dest State","Dest Zip","Dest Ctry",
    "Note Type","Subject","Comments","Item Id","Actual Qty UOM","Actual Length","Actual Width",
    "Actual Height","Description","OID","Shipment Final Destination State","Late Pickup Date/Time",
    "Inbound Load ID","Outbound Load ID","Outbound Load Service ID","Outbound Load TCN",
    "Outbound Load Carrier","Outbound Load Last Stop Number","MDD","Outbound Load Location ID",
    "Outbound Load Next Stop Location","Optimizer Queue ID"
];


app.post("/upload", upload.fields([{ name: "csv1" }, { name: "csv2" }]), async (req, res) => {
    try {
        if (!req.files || !req.files.csv1 || !req.files.csv2) {
            return res.status(400).send("Missing files");
        }

        const file1 = req.files.csv1[0].path;
        const file2 = req.files.csv2[0].path;

        const inbound = await loadCSVRows(file1);
        const outbound = await loadCSVRows(file2);
        const merged = [...inbound, ...outbound];

        await new Promise((resolve, reject) => {
            db.query("TRUNCATE TABLE master_data", (err) => err ? reject(err) : resolve());
        });

        for (const row of merged) {
            const values = MASTER_COLS.map(c => row[c] ?? null);
            const colList = MASTER_COLS.map(c => `\`${c}\``).join(",");
            const placeholders = MASTER_COLS.map(() => "?").join(",");
            const sql = `INSERT INTO master_data (${colList}) VALUES (${placeholders})`;
            await new Promise((resolve, reject) => {
                db.query(sql, values, (err) => err ? reject(err) : resolve());
            });
        }

        const mergedFile = path.join(__dirname, "output", "merged.csv");
        if (fs.existsSync(mergedFile)) {
            try { fs.unlinkSync(mergedFile); } catch (e) { console.error("Could not delete merged.csv:", e); }
        }
        await new Promise((resolve, reject) => {
            const ws = fs.createWriteStream(mergedFile);
            fastcsv.write(merged, { headers: true })
                .pipe(ws)
                .on("finish", resolve)
                .on("error", reject);
        });

        res.send(`
            <html><head><script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script></head><body>
            <script>
                Swal.fire({
                    title: "Upload Completed!",
                    text: "${merged.length} rows merged and inserted.",
                    icon: "success"
                }).then(()=> window.location.href = "/");
            </script></body></html>
        `);
    } catch (err) {
        console.error("UPLOAD ERROR:", err);
        res.status(500).send("Server Error");
    }
});


app.get("/merged-data", (req, res) => {
    db.query("SELECT * FROM master_data", (err, rows) => {
        if (err) {
            console.error("DB ERROR /merged-data:", err);
            return res.status(500).json([]);
        }
        res.json(rows);
    });
});
app.get("/download-merged", (req, res) => {
    const sql = "SELECT * FROM master_data";

    db.query(sql, (err, rows) => {
        if (err) {
            console.error("DB ERROR /download-merged:", err);
            return res.status(500).send("Database error");
        }

       
        const cleanedRows = rows.map(r => {
            const { id, ...rest } = r;
            return rest;
        });

        res.setHeader("Content-Disposition", "attachment; filename=merged.csv");
        res.setHeader("Content-Type", "text/csv");

        fastcsv.write(cleanedRows, { headers: true }).pipe(res);
    });
});


app.get("/get-columns", (req, res) => {
    db.query("SHOW COLUMNS FROM master_data", (err, results) => {
        if (err) {
            console.error("DB ERROR /get-columns:", err);
            return res.status(500).json([]);
        }
        const cols = results.map(r => r.Field).filter(c => c !== "id");
        res.json(cols);
    });
});


app.post("/generate-report", (req, res) => {
    const cols = req.body.columns;
    const filename = req.body.filename;

    if (!cols || !cols.length) return res.status(400).send("No columns selected");
    if (!filename) return res.status(400).send("Filename is required");

    const sql = `SELECT ${cols.map(c => `\`${c}\``).join(",")} FROM master_data`;

    db.query(sql, (err, rows) => {
        if (err) {
            console.error("DB ERROR /generate-report:", err);
            return res.status(500).send("DB Error");
        }

        const outputPath = path.join(__dirname, "output", `${filename}.csv`);
        const ws = fs.createWriteStream(outputPath);
        fastcsv.write(rows, { headers: true })
            .pipe(ws)
            .on("finish", () => res.send("Report ready"))
            .on("error", (err) => {
                console.error("Write CSV error:", err);
                res.status(500).send("Write error");
            });
    });
});


app.get("/generated-reports", (req, res) => {
    const folder = path.join(__dirname, "output");
    fs.readdir(folder, (err, files) => {
        if (err) {
            console.error("READ OUTPUT ERROR:", err);
            return res.status(500).json([]);
        }

        const csvFiles = files
            .filter(f => f.toLowerCase().endsWith(".csv"))
            .filter(f => f.toLowerCase() !== "merged.csv");

        res.json(csvFiles);
    });
});


app.get("/output/:filename", async (req, res) => {
    try {
        const filename = req.params.filename;
        const file = path.join(__dirname, "output", filename);
        if (!fs.existsSync(file)) return res.status(404).json({ error: "Not found" });

        const rows = await loadCSVRows(file);
        res.json(rows);
    } catch (err) {
        console.error("ERROR /output/:filename", err);
        res.status(500).json([]);
    }
});


app.get("/download/:filename", (req, res) => {
    const file = path.join(__dirname, "output", req.params.filename);
    if (!fs.existsSync(file)) return res.status(404).send("File not found");
    res.download(file);
});


app.delete("/delete-report/:filename", (req, res) => {
    const file = path.join(__dirname, "output", req.params.filename);
    if (!fs.existsSync(file)) return res.status(404).send("File not found");
    fs.unlink(file, (err) => {
        if (err) {
            console.error("DELETE ERROR:", err);
            return res.status(500).send("Error deleting file");
        }
        res.send("Report deleted successfully");
    });
});


/**
 * Save edited report (overwrites existing CSV in /output)
 * Expects JSON body: an array of objects where keys are column headers.
 */
app.post("/save-report/:filename", (req, res) => {
    try {
        const rawFilename = req.params.filename || "";
        // Prevent directory traversal: use basename
        const safeFilename = path.basename(rawFilename);
        const file = path.join(__dirname, "output", safeFilename);

        if (!fs.existsSync(file)) {
            return res.status(404).send("File not found");
        }

        const rows = req.body;
        if (!Array.isArray(rows)) {
            return res.status(400).send("Invalid data");
        }

        // write out CSV (overwrite)
        const ws = fs.createWriteStream(file);
        fastcsv.write(rows, { headers: true })
            .pipe(ws)
            .on("finish", () => res.send("Saved"))
            .on("error", (err) => {
                console.error("SAVE CSV ERROR:", err);
                res.status(500).send("Failed to save");
            });

    } catch (err) {
        console.error("SAVE ERROR:", err);
        res.status(500).send("Server error");
    }
});


app.listen(5000, () => console.log("Server running at http://localhost:5000"));
