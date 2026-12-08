const { registerSchema } = require("../validators/auth.validator");
const { registerUser } = require("../services/auth.service");
const{loginUser}=require("../services/auth.service");
const {z, intersection}=require("zod");
const {getCurrentUser}=require("../services/auth.service")
const register = async (req, res) => {
    try {
        // 1. የተላከውን መረጃ ማረጋገጥ
        const validation = registerSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: validation.error.issues
            });
        }

        // 2. User መመዝገብ
        const user = await registerUser(validation.data);

        // 3. የተሳካ ምላሽ መላክ
        return res.status(201).json({
            message: "User registered successfully",
            user
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(400).json({
            message: error.message
        });
    }
};
const loginSchema=z.object({email:z.string().email("invalid email address"),
    password:z.string().min(8,"password must be at least 8 characters")
});
const login=async(req,res)=>{
    try{
        const validation =loginSchema.safeParse(req.body);
        if(!validation.success){
            return res.status(400).json({
                message:"validation failed",
                error:validation.error.issues
            });
        }
        const result =await loginUser(validation.data.email,validation.data.password);
    
    return res.status(200).json({
        message:"login successful",
        user:result.user,
        token:result.token
    });
}catch(error){
    console.error("loginerror:",error);
    return res.status(401).json({
        message:error.message
    });
}
};
const me=async(req,res)=>{
    try{
        const user=await getCurrentUser(req.user.id);
        return res.status(200).json({
            message:"user profile fetched successfully",
            user
        });
    }
    catch(error){
        return res.status(400).json
({
    message:error.message
});  }
};
const logout=async(req,res)=>{
    return res.status(200).json({
        message:"logout succssful",
        instruction:"please remove your token from the client"
    });
};
module.exports = { register,login,me,logout};