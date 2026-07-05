const db = require("../config/database");
const bcrypt = require("bcryptjs");

const getEmployeeColumns = async () => {
  const [columns] = await db.execute("SHOW COLUMNS FROM employees");
  return columns.map((column) => column.Field);
};

const getEmployeeColumn = async (candidateColumns) => {
  const columns = await getEmployeeColumns();
  return candidateColumns.find((column) => columns.includes(column)) || null;
};

const getUserColumns = async () => {
  const [columns] = await db.execute("SHOW COLUMNS FROM users");
  return columns.map((column) => column.Field);
};

const getUserEmailColumn = async () => {
  const fields = await getUserColumns();
  return ["email", "emailAddress", "userEmail", "username", "userName", "user_name"].find((column) => fields.includes(column)) || null;
};

const getUserFullNameColumn = async () => {
  const fields = await getUserColumns();
  return ["fullName", "full_name", "name", "employeeName"].find((column) => fields.includes(column)) || null;
};

exports.getEmployeeByEmail = async (email) => {
  const userEmailColumn = await getUserEmailColumn();

  if (!userEmailColumn) {
    return [];
  }

  const [rows] = await db.execute(
    `SELECT e.* FROM employees e JOIN users u ON e.userId = u.id WHERE u.${userEmailColumn} = ?`,
    [email]
  );

  return rows;
};

exports.getEmployees = async () => {
  const departmentColumn = await getEmployeeColumn(["department", "dept"]);
  const designationColumn = await getEmployeeColumn(["designation", "role", "position"]);
  const userEmailColumn = await getUserEmailColumn();
  const userFullNameColumn = await getUserFullNameColumn();

  const selectColumns = ["COALESCE(e.id, u.id) AS id", "u.id AS userId"];
  if (departmentColumn) {
    selectColumns.push(`e.${departmentColumn} AS department`);
  }
  if (designationColumn) {
    selectColumns.push(`e.${designationColumn} AS designation`);
  }

  let selectSql = `SELECT ${selectColumns.join(", ")}`;
  if (userFullNameColumn) {
    selectSql += `, u.${userFullNameColumn} AS fullName`;
  }
  if (userEmailColumn) {
    selectSql += `, u.${userEmailColumn} AS email`;
  }
  selectSql += ` FROM users u LEFT JOIN employees e ON e.userId = u.id WHERE u.roleId = 2 ORDER BY u.id`;

  const [rows] = await db.execute(selectSql);

  return rows.map((row) => ({
    ...row,
    fullName: row.fullName || row.name || row.employeeName || null,
    email: row.email || null,
    department: row.department || null,
    designation: row.designation || null,
  }));
};

exports.addEmployee = async (
  fullName,
  email,
  department,
  designation
) => {
  const columns = await getEmployeeColumns();
  const departmentColumn = ["department", "dept"].find((column) => columns.includes(column)) || "department";
  const designationColumn = ["designation", "role", "position"].find((column) => columns.includes(column)) || "designation";
  const userEmailColumn = await getUserEmailColumn();

  const [userRows] = await db.execute(
    `SELECT id FROM users WHERE ${userEmailColumn || "email"} = ?`,
    [email]
  );

  if (!userRows.length) {
    throw new Error("User not found for employee creation");
  }

  const insertColumns = ["userId"];
  const insertValues = [userRows[0].id];

  if (columns.includes(departmentColumn)) {
    insertColumns.push(departmentColumn);
    insertValues.push(department);
  }
  if (columns.includes(designationColumn)) {
    insertColumns.push(designationColumn);
    insertValues.push(designation);
  }

  const placeholders = insertColumns.map(() => "?").join(", ");

  return db.execute(
    `INSERT INTO employees (${insertColumns.join(", ")}) VALUES (${placeholders})`,
    insertValues
  );
};

exports.updateEmployee = async (id, data) => {
  const { department, designation } = data;
  const columns = await getEmployeeColumns();
  const departmentColumn = ["department", "dept"].find((column) => columns.includes(column)) || "department";
  const designationColumn = ["designation", "role", "position"].find((column) => columns.includes(column)) || "designation";

  const updateColumns = [];
  const updateValues = [];

  if (columns.includes(departmentColumn)) {
    updateColumns.push(`${departmentColumn} = ?`);
    updateValues.push(department);
  }
  if (columns.includes(designationColumn)) {
    updateColumns.push(`${designationColumn} = ?`);
    updateValues.push(designation);
  }

  updateValues.push(id);

  return db.execute(
    `UPDATE employees SET ${updateColumns.join(", ")} WHERE id = ?`,
    updateValues
  );
};

exports.deleteEmployee = async (id) => {
  return db.execute("DELETE FROM employees WHERE id = ?", [id]);
};