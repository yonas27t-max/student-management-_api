const {z}=require("zod");
const registerSchema=z.object({
    name:z.string().min(2,"name must be at lease two characher"),
    email: z.string().email("Invalid email address"),
    password:z.string().min(8,"password must be at least 8 charachters")
});
module.exports={registerSchema};