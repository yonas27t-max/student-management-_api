require("dotenv").config();
const express=require("express");
const prisma=require("./src/config/prisma");
const studentRoutes=require("./src/routes/student.routes");
const errorMiddleware = require("./src/middleware/error.middleware");
const app=express();
const authRoutes=require("./src/routes/auth.routes");
app.use(express.json());
app.use("/api/auth",authRoutes);
app.use("/api/students",studentRoutes);

// Centralized error handling middleware
app.use(errorMiddleware);
// to chack hom rout
app.get("/",(req,res)=>{
    res.json({
        message:"student management api is running"
    });
});
//to chack database conncetion
app.get("/api/health",async(req,res)=>{
    try{
        await prisma.$queryRaw`SELECT 1`;
        res.status(200).json({
            message:"server and database is conncected succssfully",
            database:"connected"
        });
    }
    catch(error){
        res.status(500).json({
            message:"database connection is faiiled"
        });
    }
});
// Handle routes that do not exist
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

//sever pport
const PORT=process.env.PORT||6000;
app.listen(PORT,()=>{
    console.log(`server runnimg on port ${PORT}`);
});