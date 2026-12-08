const prisma = require("../config/prisma");

const createStudent = async (studentData) => {

    // Check if student email already exists
    const existingStudent = await prisma.student.findUnique({
        where: {
            email: studentData.email
        }
    });

    if (existingStudent) {
        throw new Error("Student email already exists");
    }

    // Create student in database
    const student = await prisma.student.create({
        data: {
            name: studentData.name,
            email: studentData.email,
            age: studentData.age,
            course: studentData.course,
            gpa: studentData.gpa
        }
    });

    return student;
};
const getAllStudents=async()=>{
    const students=await prisma.student.findMany({
        orderBy:{
            createdAt:"desc"
        }
    });
    return students;
};
const getStudentById = async (id) => {
    const student = await prisma.student.findUnique({
        where: {
            id: id
        }
    });

    if (!student) {
        throw new Error("student not found");
    }

    return student;
};const searchStudents=async(search)=>{
    const students= await prisma.student.findMany({
        where:{OR:[{
            name:{contains:search,
                mode:"insensitive"
            }
        },
    {email:{
        contains:search,
        mode:"insensitive"
    }},
{course:{contains:search,
    mode:"insensitive"
}}]},orderBy:{
    createdAt:"desc"
}
    });
    return students;
};
// Filter students by course and status
const filterStudents = async (filters) => {

    const where = {};

    // Filter by course
    if (filters.course) {
        where.course = {
            equals: filters.course,
            mode: "insensitive"
        };
    }

    // Filter by status
    if (filters.status) {
        where.status = filters.status;
    }

    const students = await prisma.student.findMany({
        where,
        orderBy: {
            createdAt: "desc"
        }
    });

    return students;
};
const getStudentStats = async () => {
    const totalStudents = await prisma.student.count();

    const averageResult = await prisma.student.aggregate({
        _avg: {
            gpa: true
        }
    });

    const activeStudents = await prisma.student.count({
        where: { status: "ACTIVE" }
    });

    const inactiveStudents = await prisma.student.count({
        where: { status: "INACTIVE" }
    });

    const studentsPerCourse = await prisma.student.groupBy({
        by: ["course"],
        _count: {
            id: true
        }
    });

    return {
        totalStudents,
        averageGpa: averageResult._avg.gpa || 0,
        activeStudents,
        inactiveStudents,
        studentsPerCourse
    };
};
const updateStudent=async(id,studentData)=>{
    const student =await prisma.student.findUnique({
        where:{id}
    });
    if(!student){
        throw new Error("student not found");

    }
    const updatedStudent=await prisma.student.update({
        where:{id},
        data:studentData
    });
    return updatedStudent;
};
const deleteStudent=async(id)=>{
    const student=await prisma.student.findUnique
({
    where:{id}
});if(!student){
    throw new Error("student not found");

}
const deltedStudent=await prisma.student.delete({
    where:{id}

});
return deltedStudent;}
module.exports = {
     createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    searchStudents,
    getStudentStats,filterStudents
};