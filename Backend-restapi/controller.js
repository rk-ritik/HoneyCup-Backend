const { addProductItem, addProductItems, fetchVegProducts, addNewVegProduct, addNewVegProducts, addNewNonVegProduct, addNewNonVegProducts, fetchAllVegProducts, fetchAllNonVegProducts, createNewOrder, updateSpecificVeg, deleteVegProduct, fetchAllOrders, saveRegisterDetails } = require("./service");

const createProductItem = (req, res) => {
    let newproduct = req.body;
    addProductItem(newproduct);
    res.send("Product added successfully");
}

const createProductItems = (req, res) => {
  let newproducts = req.body;
  addProductItems(newproducts);
  res.send("All products added successfully");
}

const addVegProduct = (req,res) => {
  addNewVegProduct(req.body);
  res.send("one veg product added successfully");
}

const addAllVegProducts =(req, res) => {
  addNewVegProducts(req.body);
  res.send("All veg products added successfully");
}

const addNonVegProduct= (req,res) => {
  addNewNonVegProduct(req.body);
  res.send("one Nonveg product added successfully");
}

const addAllNonVegProducts =(req, res) => {
  addNewNonVegProducts(req.body);
  res.send("All Nonveg products added successfully");
}

const getVegProducts = async(req, res) => {
  try {
    const veg = await fetchAllVegProducts();
    res.json(veg);
  }
  catch(err){
    res.status(500).json({message: "server error"});
  }
}

const getNonVegProducts = async(req, res) => {
  try {
    const nonveg = await fetchAllNonVegProducts();
    res.json(nonveg);
  }
  catch(err){
    res.status(500).json({message: "server error"});
  }
}


// Update product
const updateVegProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedProduct = await updateSpecificVeg(id, updates);
    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Product updated", product: updatedProduct });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete product
const deleteVeg = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteVegProduct(id);
    if (!deleted) return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};






// const createOrder = (req, res) => {
//   let orderDetails = req.body;
//   createNewOrder(orderDetails);
//   res.send("Order created successfully");
// }



const createOrder = async (req, res) => {
  try {
    const orderDetails = req.body;

    const savedOrder = await createNewOrder(orderDetails);  // ✔ wait for DB save

    res.status(201).json({
      message: "Order created successfully",
      data: savedOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create order",
      error: error.message,
    });
  }
};



const getAllOrders =  async (req, res) => {
  try {
    const orders = await fetchAllOrders();

    return res.status(200).json({
      message: "Orders fetched successfully",
      data: orders,
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};



const registerUser = async (req, res) => {
    //get the request body 
    const userDetails = req.body;

    // send the details to Service
    const savedUser = await saveRegisterDetails(userDetails);

    //send the reponse 
    res.send("Registation successfull....")
}





module.exports = {
  createProductItem,
  createProductItems,
  getVegProducts,
  getNonVegProducts,
  addVegProduct,
  addAllVegProducts,
  addAllNonVegProducts,
  addNonVegProduct,
  createOrder,
  updateVegProducts,
  deleteVeg,
  getAllOrders,
  registerUser
};
