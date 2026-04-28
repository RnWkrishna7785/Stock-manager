let products = [
    { id: 1, name: "Luxury Oud Perfume", price: 2500, category: "Fragrance" },
    { id: 2, name: "Smart Watch V8", price: 4500, category: "Electronics" },
    { id: 3, name: "Wireless Headphones", price: 3200, category: "Accessories" },
    { id: 4, name: "Leather Wallet", price: 1200, category: "Fashion" },
    { id: 5, name: "Mechanical Keyboard", price: 5500, category: "Computing" },
    { id: 6, name: "Gaming Mouse", price: 1800, category: "Computing" },
    { id: 7, name: "Duffel Bag", price: 2200, category: "Travel" },
    { id: 8, name: "Running Shoes", price: 3500, category: "Footwear" },
    { id: 9, name: "Coffee Maker", price: 8000, category: "Kitchen" },
    { id: 10, name: "Table Lamp", price: 1500, category: "Home Decor" }
];


exports.getProducts = (req, res) => {
    res.render('index',{products})
}

exports.getForm = (req, res) => {
    res.render('add')
}

exports.createProduct = (req, res) => {
    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        price: req.body.price,
        category: req.body.category
    };
    products.push(newProduct);
    res.redirect('/')
};

exports.editForm = (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    if (product) {
        res.render("edit", { product })
    }
    else {
        res.send("product not found")
    }
};

exports.updateProduct = (req, res) => {
    const index = products.findIndex(p => p.id == req.params.id);
    if (index> -1) {
        products[index] = {
            id: Number(req.params.id),
            name: req.body.name,
            price: req.body.price,
            category:req.body.category
        }
    }
    res.redirect('/');
}

exports.deleteProduct = (req,res) => {
    products=products.filter(p => p.id != req.params.id);
        res.redirect("/");
    
}
