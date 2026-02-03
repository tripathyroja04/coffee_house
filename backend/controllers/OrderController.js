const Order = require("../models/Order");

exports.CreateOrder = async (req,res)=>{
    try {

        const {items, totalPrice} = req.body;

        const order = await Order.create({  
            user: req.user.id,
            items,
            totalPrice
        });


        return res.json({
            message:"Order Created Successfully",
            user:req.user,
            order:order,
            status:true
        })
    } catch (err) {
         return res.json({
             message:"Order Failed ",
             status:false,
             error: err.message

         })
    }
}

exports.getAllOrders = async (req,res)=>{
    try {

        const orders = await Order.find()
      .populate("user", "name phone email")
      .populate("items.product", "name price imageUrl");
                  

        return res.json({
            message:"Let's get orders", 
            status:true,
            orders
        })

    }catch(err){
        return res.json({
            message:"Failed to fetch orders",
            status:false,
            error: err.message
        })
    }
}