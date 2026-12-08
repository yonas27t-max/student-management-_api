const {createStudentSchema}=require("../validators/student.validator");
const{
    cteatedStudentSchema,
    updateStudentSchema
}=require("../validators/student.validator")
const{ createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    searchStudents,
    getStudentStats,filterStudents
}=require("../services/student.service");
const create=async(req,res)=>{
    try{
        const validation=createStudentSchema.safeParse(req.body);
        if(!validation.success){
            return res.status(400).json({
                message:"validation failed",
                error:validation.error.issues
            });
        }
        const student =await createStudent(validation.data);
        return res.status(201).json({
            message:"student created successfully",
            student
        });
    }catch (error){
        console.error("create student error:",error);
        return res.status(400).json({
            message:error.message
        });
    }
}
const getAll=async(req,res)=>{
    try{
        const students=await getAllStudents();
        return res.status(200).json({
            message:"student fetched successfully",
            count:students.length,
            students
        });
    }catch(error){
        console.error("get student error",error);
        return res.status(500).json({
            message:error.message
        });
    };
};
const search=async(req,res)=>{
    try{const keyword=req.query.search;
        if(!keyword||keyword.trim()===""){
            return res.status(400).json({
                message:"please provied a search keyword"
            });
        }
        const students=await searchStudents(keyword);
        return res.status(200).json({
            message:"student search successfully",
            count:students.length,
            students
        });
    }
    catch(error){
        console.error("search student error:",error);
        return res.status(500).json({
            message:error.message
        });
    }
};
// Filter students by course and status
const filter = async (req, res) => {
    try {
        const filters = {
            course: req.query.course,
            status: req.query.status
        };

        // Validate status
        if (
            filters.status &&
            !["ACTIVE", "INACTIVE"].includes(filters.status)
        ) {
            return res.status(400).json({
                message: "Status must be ACTIVE or INACTIVE"
            });
        }

        const students = await filterStudents(filters);

        return res.status(200).json({
            message: "Students filtered successfully",
            count: students.length,
            students
        });

    } catch (error) {
        console.error("Filter students error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};
const getOne = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const student = await getStudentById(id);

        return res.status(200).json({
            message: "Student found successfully",
            student
        });

    } catch (error) {
        if (error.message === "student not found") {
            return res.status(404).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Failed to get student"
        });
    }
};
const update = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const validation = updateStudentSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: validation.error.issues
            });
        }

        const student = await updateStudent(id, validation.data);

        return res.status(200).json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        console.error("Update student error:", error);

        if (error.message === "Student not found") {
            return res.status(404).json({
                message: error.message
            });
        }

        return res.status(400).json({
            message: error.message
        });
    }
};const remove = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const student = await deleteStudent(id);

        return res.status(200).json({
            message: "Student deleted successfully",
            student
        });

    } catch (error) {
        console.error("Delete student error:", error);

        if (error.message === "Student not found") {
            return res.status(404).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: error.message
        });
    }
};
const stats = async (req, res) => {
    try {
        const statistics = await getStudentStats();

        return res.status(200).json({
            message: "Student statistics fetched successfully",
            statistics
        });
    } catch (error) {
        console.error("Student statistics error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};
module.exports={getAll,remove,update,create,getOne,search,stats,filter}