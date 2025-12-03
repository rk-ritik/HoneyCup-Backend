const { createOrder, createProductItem, createProductItems, addVegProduct, addAllVegProducts, addAllNonVegProducts, addNonVegProduct, getVegProducts, getNonVegProducts, updateVegProducts, deleteVeg, getAllOrders, registerUser } = require("./controller");

// importing the express module
const router = require("express").Router();

//post call
router.post("/save",createProductItem);
router.post("/saveall",createProductItems);

// post calls for veg ,non-veg products.
router.post("/saveVeg", addVegProduct);
router.post("/saveAllVeg",addAllVegProducts);
router.post("/saveNonVeg", addNonVegProduct);
router.post("/saveAllNonVeg",addAllNonVegProducts);

router.post("/register", registerUser);


//order saved url 
router.post("/orders", createOrder);
router.get("/getOrders", getAllOrders);


// get calls for veg ,non-veg products.
router.get("/getVeg", getVegProducts);
router.get("/getNonVeg", getNonVegProducts);



// upadate specific fields
router.patch("/updateVeg/:id", updateVegProducts);
router.delete("/deleteVeg/:id", deleteVeg);



//export the router object 
module.exports = router;