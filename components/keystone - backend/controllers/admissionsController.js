export const getAdmissionsInfo = (req, res) => {
  res.json({
    eligibility: "Passed 10+2 with Physics, Chemistry, Mathematics and a valid CET/JEE score.",
    fees: "₹85,000 per year",
    process: ["Apply online", "Attend counseling", "Pay admission fees"]
  });
};
