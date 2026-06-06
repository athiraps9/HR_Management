require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const morgan= require('morgan');
const helmet = require('helmet');



const app = express();


app.use(cors());    
app.use(morgan('dev'));
app.use(helmet());
app.use(express.json());



mongoose.connect(process.env.MONGO_URI).then(()=>{console.log('Connected to MongoDB')}).catch((err)=>{console.log('Error connecting to MongoDB', err)});
app.get('/',(req,res)=>{
    res.send('Server is running');
})

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});