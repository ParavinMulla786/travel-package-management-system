const express = require("express");

const router = express.Router();

const validatePackage = require("../middleware/validatePackage");

const {

    addPackage,
    getAllPackages,
    getPackageById,
    updatePackage,
    deletePackage,
    searchPackage,
    premiumPackage,
    countPackage,
    highestPrice

} = require("../controllers/packageController");


router.post("/", validatePackage, addPackage);

router.get("/", getAllPackages);

router.get("/search", searchPackage);

router.get("/premium", premiumPackage);

router.get("/count", countPackage);

router.get("/highest-price", highestPrice);

router.get("/:id", getPackageById);

router.put("/:id", updatePackage);

router.delete("/:id", deletePackage);

module.exports = router;