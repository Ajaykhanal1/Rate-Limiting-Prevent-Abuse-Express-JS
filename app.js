const express = require('express');
const cors = require('cors');
const app = express();

const helmet = require('helmet');
app.use(helmet());


const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs : 15*60*1000,  //15 minutes
    max: 2    // 2 requests
});
app.use(limiter);

app.use(cors());

app.get('/',(req,res)=>{
    res.send("Limiting user to site to prevent from site terminate..")
});

app.listen(3000);