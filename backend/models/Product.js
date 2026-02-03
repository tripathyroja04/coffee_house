const mongoose = require('mongoose');       

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: false,
    },
    price: {
        type: Number,
        required: true,
    },
    imageUrl: {
        type: String,
        required: false,
    },
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;