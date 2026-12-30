const express =   require("express");

const app =   express();
app.use(express.json());

let employees = [];
let nextId =  1;

app.get("/employees", (req, res) => {
  res.json(employees);
} );

app.post("/employees", (req, res) => {
  const employee  = {  id: nextId++, ...req.body };
  employees.push( employee);
  res.status(201).json(employee);
}) ;

app.put("/employees/:id", (req, res) => {
  const id =  Number(req.params.id);
  const index = employees.findIndex((employee) => employee.id === id);

  if (index ===  -1) {
    return res.status(404).json({ message: "Employee not found" });} 

  employees[index]  = {  ...employees[index], ...req.body, id };
  res.json(employees[index]);
});

app.delete("/employees/:id", (req, res) => {
  const id = Number( req.params.id);
  const index = employees.findIndex((employee) => employee.id === id);

  if (index  === -1) {
    return res.status(404).json({ message: "Employee not found" });}


  const deletedEmployee = employees.splice(index, 1)[0];
  res.json(deletedEmployee);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Employee CRUD server running on port 3000`);
});
