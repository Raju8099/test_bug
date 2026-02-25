const db = require("../config/db");


// CREATE
exports.addEmployee = (req, res) => {

  const { name, email, role, salary } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and Email required"
    });
  }

  const sql = `
    INSERT INTO employees (name, email, role, salary)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, email, role, salary], (err, result) => {

    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Database error"
      });
    }

    res.status(201).json({
      message: "Employee added successfully",
      id: result.insertId
    });
  });
};


// READ
exports.getEmployees = (req, res) => {

  db.query("SELECT * FROM employees", (err, result) => {

    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Database error"
      });
    }

    res.status(200).json(result);
  });
};


// UPDATE
exports.updateEmployee = (req, res) => {

  const { id } = req.params;
  const { name, email, role, salary } = req.body;

  const sql = `
    UPDATE employees
    SET name=?, email=?, role=?, salary=?
    WHERE id=?
  `;

  db.query(sql, [name, email, role, salary, id], (err, result) => {

    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Database error"
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.status(200).json({
      message: "Employee updated"
    });
  });
};


// DELETE
exports.deleteEmployee = (req, res) => {

  const { id } = req.params;

  db.query("DELETE FROM employees WHERE id=?", [id], (err, result) => {

    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Database error"
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.status(200).json({
      message: "Employee deleted"
    });
  });
};
