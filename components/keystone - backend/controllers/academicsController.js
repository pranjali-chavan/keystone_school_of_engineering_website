export const getAcademics = (req, res) => {
  res.json({
    departments: [
      { name: "Computer Engineering", head: "Dr. A. Deshmukh" },
      { name: "Mechanical Engineering", head: "Prof. S. Patil" },
      { name: "Civil Engineering", head: "Dr. R. Jadhav" }
    ]
  });
};
