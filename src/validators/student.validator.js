const {z}=require("zod");
const createStudentSchema=z.object({
    name:z.string().min(2,"name must be at least 2 characters"),
    email:z.string().email("invalid emil address"),
    age:z.number().int().min(1).max(120),
    course:z.string().min(2,"course is required"),
    gpa:z.number().min(0).max(4).default(0)
});
const updateStudentSchema=createStudentSchema.partial().extend({
    status:z.enum(["ACTIVE","INACTIVE"]).optional()
}).refine((data)=>Object.keys(data).length>0,"at leaset one filed is required");
module.exports={
    createStudentSchema,updateStudentSchema
};