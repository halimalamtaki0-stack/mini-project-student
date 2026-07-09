import { Router } from "express";
// زدنا الدالات الجداد هنا ف الـ Import من الـ Controller ديالنا
import {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} from "../controllers/student.controller";

const router = Router();

// 1. الزيادة (Create)
router.post("/", createStudent);

// 2. جلب كاع الطلاب (Read All)
router.get("/", getStudents);

// 3. جلب طالب واحد (Read One)
router.get("/:id", getStudentById);

// 4. التعديل (Update) - زدنا هاد السطر
router.put("/:id", updateStudent);

// 5. المسح (Delete) - زدنا هاد السطر
router.delete("/:id", deleteStudent);

export default router;
