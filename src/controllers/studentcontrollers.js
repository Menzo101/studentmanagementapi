import User from "../models/studentmodel.js";
// get all student 
export const getAllStudent = async (req, res) => {
   try {
      const allStudent = await User.find();;
      res.status(200).json({ totalNumber: allStudent.length, message: "All students retrieved", data: allStudent, })
   }
   catch (error) {
      console.log(error.message)
      res.status(400).json({ message: error.message })
   }
}

// post a student data ;
export const createStudent = async (req, res) => {
   try {
      const { firstName, lastName, age, subject } = req.body;
      const createStudent = await User.create({
         firstName,
         lastName,
         age,
         subject
      })
      res.status(201).json({ message: " student data has been created successfullty", data: createStudent });
   }
   catch (error) {
      console.log(error.message)
      res.status(400).json({ message: error.message })
   }
}

//   getting a student by id;
export const getStudentById = async (req, res) => {
   try {
      const { id
      } = req.params;
      const student = await User.findById(id);

      if (!student) {
         return res.status(400).json({ message: "student not found" })
      }
      return res.status(200).json({ success: true, data: student })
   } catch (error) {
      console.log(error.message);
      res.status(400).json({ message: error.message })
   }
}
// update a student data;
export const updateStudent = async (req, res) => {

   try {
      const { id } = req.params;
      const { age, subject } = req.body;
      // logic to check the conditions 
      const student = await User.findByIdAndUpdate(id, { age, subject }, { new: true, runValidators: true });
      if (!student) {
         return res.status(400).json({ success: false, message: "no student found" });

      }
      res.status(200).json({ success: true, message: "object updated successfully", data: student })
   } catch (error) {
      console.log(error.message);
      res.status(400).json({ message: error.message })
   }
}

// delete a student 
export const deleteStudent = async (req, res) => {
   try {
      const { id } = req.params;
      const student = await User.findByIdAndDelete(id);
      if (!student) {
         return res.status(400).json({ success: false, message: "student not found" })
      };
      res.status(200).json({ success: true, "message": "student deleted successfully " })
   } catch (error) {
      console.log(error.message);
      res.status(400).json({ message: error.message })
   }
}