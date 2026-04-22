const express = require("express");
const multer = require("multer");
const router = express.Router();

let requests = [];

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

router.post("/submit", upload.single("screenshot"), (req, res) => {
  const { epic, mobile } = req.body;

  const newRequest = {
    id: Date.now(),
    epic,
    mobile,
    screenshot: req.file.filename,
    status: "Pending"
  };

  requests.push(newRequest);

  res.json({ status: "ok" });
});

router.get("/admin", (req, res) => {
  res.render("admin", { requests });
});

router.get("/approve/:id", (req, res) => {
  const id = parseInt(req.params.id);

  requests = requests.map(r => {
    if (r.id === id) r.status = "Approved";
    return r;
  });

  res.redirect("/admin");
});

module.exports = router;