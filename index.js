let express = require('express');

let app = express();

let data = [

    { 'name': "deepak", phone: "8256479514", address: "b-155", salary: "15000" },
    { 'name': "keshav", phone: "8256479514", address: "b-156", salary: "15000" },
    { 'name': "manish", phone: "8256479514", address: "b-157", salary: "15000" },
    { 'name': "ronak", phone: "8256479514", address: "b-158", salary: "15000" },
    { 'name': "gaurav", phone: "8256479514", address: "b-159", salary: "15000" },
    { 'name': "raghav", phone: "8256479514", address: "b-160", salary: "15000" },
    { 'name': "sunil", phone: "8256479514", address: "b-161", salary: "15000" },
    { 'name': "mohit", phone: "8256479514", address: "b-162", salary: "15000" },
    { 'name': "rakesh", phone: "8256479514", address: "b-163", salary: "15000" },
    { 'name': "rohit", phone: "8256479514", address: "b-164", salary: "15000" },
    { 'name': "naresh", phone: "8256479514", address: "b-165", salary: "15000" },
    { 'name': "gopal", phone: "8256479514", address: "b-166", salary: "15000" },
    { 'name': "suresh", phone: "8256479514", address: "b-167", salary: "15000" },
    { 'name': "nitesh", phone: "8256479514", address: "b-168", salary: "15000" },
    { 'name': "jishan", phone: "8256479514", address: "b-169", salary: "15000" },
    { 'name': "vipin", phone: "8256479514", address: "b-170", salary: "15000" },


];

app.get ("/", async (req, res) => {

    res.json(data)

});

app.get ("/calc/:num1/:num2/:opt", async (req, res) => {

    let num1 = parseInt(req.params.num1);
    let num2 = parseInt(req.params.num2);
    let opt = parseInt(req.params.opt);

    let ans = 0;

    if(opt == 1)
    {

        ans = num1 + num2;
    }

    else if (opt == 2)
    {
        ans = num1 - num2;
    }

    else if(opt == 3)
    {
        ans = num1 * num2;
    }

    else if(opt == 4)
    {
        ans = num1 * num2;
    }

    res.json ({answer:ans});

});

app.get("/parking/:v/:h/" , (req , res)=> {

    let v = parseInt(req.params.v);
    let h = parseInt(req.params.h);

    let bill = 0;
    
    if(v==1)
    {
        bill = h * 5;
    }
    else if (v==2)
    {
        bill = h * 10;
    }
    else if(v==3)
    {
        bill = h * 15;
    }
    else if(v==4)
    {
        bill = h * 20;
    }

    res.json({bill:bill});
})

app.listen(9000, ()=>{ console.log("server started at http:/localhost:9000")});



