const packages = require("../data/packages");


// Add Package

const addPackage = (req, res) => {

    const newPackage = {
        id: packages.length + 1,
        ...req.body
    };

    packages.push(newPackage);

    res.status(201).json(newPackage);

};


// Get All Packages

const getAllPackages = (req, res) => {

    let result = [...packages];

    const { location, minPrice, maxPrice, sort } = req.query;

    if (location) {
        result = result.filter(
            p => p.location.toLowerCase() === location.toLowerCase()
        );
    }

    if (minPrice) {
        result = result.filter(
            p => p.price >= Number(minPrice)
        );
    }

    if (maxPrice) {
        result = result.filter(
            p => p.price <= Number(maxPrice)
        );
    }

    if (sort === "asc") {
        result.sort((a, b) => a.price - b.price);
    }

    if (sort === "desc") {
        result.sort((a, b) => b.price - a.price);
    }

    res.json(result);

};


// Get Package By ID

const getPackageById = (req, res) => {

    const id = Number(req.params.id);

    const found = packages.find(p => p.id === id);

    if (!found) {
        return res.status(404).json({ message: "Package not found" });
    }

    res.json(found);

};


// Update Package

const updatePackage = (req, res) => {

    const id = Number(req.params.id);

    const found = packages.find(p => p.id === id);

    if (!found) {
        return res.status(404).json({ message: "Package not found" });
    }

    Object.assign(found, req.body);

    res.json(found);

};


// Delete Package

const deletePackage = (req, res) => {

    const id = Number(req.params.id);

    const index = packages.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Package not found" });
    }

    packages.splice(index, 1);

    res.json({
        message: "Package deleted successfully"
    });

};


// Search

const searchPackage = (req, res) => {

    const location = req.query.location;

    const result = packages.filter(
        p => p.location.toLowerCase() === location.toLowerCase()
    );

    res.json(result);

};


// Premium

const premiumPackage = (req, res) => {

    const result = packages.filter(
        p => p.price > 20000
    );

    res.json(result);

};


// Count

const countPackage = (req, res) => {

    res.json({
        totalPackages: packages.length
    });

};


// Highest Price

const highestPrice = (req, res) => {

    if (packages.length === 0) {
        return res.json({});
    }

    let highest = packages[0];

    packages.forEach(p => {

        if (p.price > highest.price) {
            highest = p;
        }

    });

    res.json(highest);

};


module.exports = {

    addPackage,
    getAllPackages,
    getPackageById,
    updatePackage,
    deletePackage,
    searchPackage,
    premiumPackage,
    countPackage,
    highestPrice

};