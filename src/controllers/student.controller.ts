import { Request, Response } from "express";
import Student from "../models/student.model";

// 1. الدالة ديال الـ POST (اللي جربتوها وخدمات)
export const createStudent = async (req: Request, res: Response) => {
    try {
        const newStudent = await Student.create(req.body);
        res.status(201).json(newStudent);
    } catch (error) {
        console.error("Error creating student:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

// 2. الدالة ديال الـ GET (الجديدة اللي غتجيب لينا كاع الطلاب)
export const getStudents = async (req: Request, res: Response) => {
    try {
        // Student.find() كتمشي لـ MongoDB وتجيب كاع الداتا
        const students = await Student.find();
        // كنرجعوهم للمستعمل
        res.status(200).json(students);
    } catch (error) {
        console.error("Error fetching students:", error);
        res.status(500).json({ message: "Server Error" });
    }
};
export const getStudentById = async (req: Request, res: Response) => {
    try {
        const studentId = req.params.id;
        
        // 1. زدنا هاد السطر باش نشوفو الـ ID واش كيوصل مزيان ف الـ Terminal
        console.log("=== الـ ID اللي جا من عند المستخدم هو ===", studentId);

        const student = await Student.findById(studentId);

        // 2. زدنا هاد السطر باش نشوفو MongoDB شنو رجعات لينا بالظبط
        console.log("=== الجواب ديال MongoDB هو ===", student);

        if (!student) {
             res.status(404).json({ message: "Student not found" });
             return;
        }

        res.status(200).json(student);

    } catch (error) {
        console.error("Error fetching student:", error);
        res.status(500).json({ message: "Server Error" });
    }
};
export const deleteStudent = async (req: Request, res: Response) => {
    try {
        const studentId = req.params.id;

        // كنقولو لـ Mongoose قلب على هاد الـ ID ومسحو فـ البلاصة
        const deletedStudent = await Student.findByIdAndDelete(studentId);

        // إلا مالقاش هاد الـ ID أصلاً باش يمسحو
        if (!deletedStudent) {
            res.status(404).json({ message: "Student not found to delete" });
            return;
        }

        // إلا تمسح بنجاح، كنصيفطو رسالة للمستخدم
        res.status(200).json({ message: "Student deleted successfully", deletedStudent });

    } catch (error) {
        console.error("Error deleting student:", error);
        res.status(500).json({ message: "Server Error" });
    }
};
export const updateStudent = async (req: Request, res: Response) => {
    try {
        const studentId = req.params.id;
        const newData = req.body; // البيانات الجديدة جاية ف الـ body (مثلاً السن الجديد)

        // كنعدلو البيانات. الـ { new: true } كتقول لـ Mongoose رجع لينا الطالب من بعد ما تعدل ماشي قبل
        const updatedStudent = await Student.findByIdAndUpdate(studentId, newData, { new: true });

        if (!updatedStudent) {
            res.status(404).json({ message: "Student not found to update" });
            return;
        }

        res.status(200).json(updatedStudent);

    } catch (error) {
        console.error("Error updating student:", error);
        res.status(500).json({ message: "Server Error" });
    }
};