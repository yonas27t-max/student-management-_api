const prisma=require("../config/prisma");
const bcrypt =require("bcryptjs");
const registerUser=async(userData)=>{
    const existingUser =await prisma.user.findUnique({
        where:{
            email:userData.email
        }
    });
    if(existingUser){
        throw new Error("Email already exists");
    }
    const hashedpassword=await bcrypt.hash(userData.password,10);
    const user=await prisma.user.create({
        data:{
            name:userData.name,
            email:userData.email,
            password:hashedpassword
        },
        select:{
            id:true,
            name:true,
            email:true,
            role:true,
            createdAt:true
        }
    });
    return user;


}
const loginUser=async(email,password)=>{
    const user=await prisma.user.findUnique({
        where:{email}
    });
    if(!user){
        throw new Error("invalid email or password");
    }
    const isPasswordCorrect=await bcrypt.compare(password,user.password);
    if(!isPasswordCorrect){
        throw new Error("invalid email or password");
    }
    const generateToken=require("../utils/token");
    const token=generateToken(user);
    return{
        user:{id:user.id,
            name:user.name,
            email:user.email,role:user.role
        },
        token
    };
};
const getCurrentUser=async(userId)=>{
    const user=await prisma.user.findUnique({
        where:{
            id:userId
        },
        select:{
            id:true,
            name:true,
            email:true,
            role:true,
            createdAt:true
        }
    });
    if(!user){
        throw new Error("user not found");

    }
    return user;
}
module.exports={registerUser,loginUser,getCurrentUser};