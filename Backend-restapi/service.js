
const { default: mongoose } = require("mongoose");
const ProductSchema = require("./schama");
const orderSchema = require("./OrderSchema");
const { registeratioSchema } = require("./RegistrationSchema");

let ProductModel = mongoose.model("ItemsAdd", ProductSchema);

const vegProduct =mongoose.model("Veg",ProductSchema);
const nonVegProduct =mongoose.model("nonVeg",ProductSchema);


addProductItem = (newproduct) => {
   new ProductModel(newproduct).save();
}

addProductItems = (newproducts) => {
    ProductModel.insertMany(newproducts);
}

// saving single veg product
const addNewVegProduct = (newproduct) => {
    new vegProduct(newproduct).save();
}

// saving multiple veg product
const addNewVegProducts = (newproducts) => {
    vegProduct.insertMany(newproducts);
}

const addNewNonVegProduct = (newproduct) => {
    new nonVegProduct(newproduct).save();
}

const addNewNonVegProducts =(newproducts) => {
    nonVegProduct.insertMany(newproducts);
}

// fetchinng all veg products
fetchAllVegProducts = ()=>
{
    return vegProduct.find()
}

// fetching all non-veg products
fetchAllNonVegProducts = () =>{
    return nonVegProduct.find();
}


// Update specific fields
const updateSpecificVeg = async (id, updates) => {
  const updatedProduct = await Product.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true, runValidators: true }
  );
  return updatedProduct;
};


// Delete product
const deleteVegProduct = async (id) => {
  return await Product.findByIdAndDelete(id);
};





let OrderModel = mongoose.model("Order", orderSchema);

const fetchAllOrders = async () => {
  return  await OrderModel.find();
};

// create new order
createNewOrder = (orderDetails) => {
    new OrderModel(orderDetails).save();
}



let RegisterModel = mongoose.model("registertationdetails", registeratioSchema);

const saveRegisterDetails = async (data) => {
  const user = new RegisterModel(data);
  return await user.save();
};



module.exports ={addProductItem, addProductItems,
                fetchAllVegProducts, fetchAllNonVegProducts,
                addNewVegProduct, addNewVegProducts,saveRegisterDetails,
                addNewNonVegProduct, addNewNonVegProducts,
                createNewOrder, updateSpecificVeg, deleteVegProduct,fetchAllOrders};