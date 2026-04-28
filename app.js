const express = require('express')
const app = express()
const bodyParser = require('body-parser')


app.set('view engine', 'ejs')
app.use(bodyParser.urlencoded({ extended: true }));


const productRoutes = require('./routes/productRoutes')
app.use('/',productRoutes)


const PORT = 5000;

app.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`);
})