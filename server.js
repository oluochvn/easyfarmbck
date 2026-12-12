import express from "express"
const app = express();

const users = [
    {
        email: "admin@gmail.com",
        password: "123456"
    }
];

app.use(express.json());
const port = 3000

app.get("/",(req,res) =>{
    res.send("testing")
});
app.post("/register",async (req,res) =>{
    const {username,email,password} = req.body;
    const exist = await users.findone({email});
    

});
app.post("/login",async (req,res)=>{
    const{email,password} = req.body;
    const exist = await users.findone({email});
});
app.listen(port, () =>{
    console.log(`running on port ${port}`)
});