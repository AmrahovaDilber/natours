const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config({ path: './config.env' });
const app = require('./app');


const PORT = process.env.PORT || 3000;

const DB = process.env.DATABASE;

mongoose
  .connect(DB)
  .then(() => console.log('DB connection successful!'));



const mongoose=require('mongoose')
const tourSchema=mongoose.Schema({
  name:{
    type:String,
    required:[true,'A tour must have a unique name']
  },
  rating:Number,
  price:{
    type:Number,
    required:[true,'A tour must have a price']
  }
}) 

const Tour=mongoose.model('Tour',tourSchema)
new Tour()

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}...`);
});
