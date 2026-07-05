const db = require("../config/database");

const ensureEmployeeProfile = async (userId) => {
  if (!userId) {
    return null;
  }

  const [existingRows] = await db.execute(
    "SELECT id FROM employees WHERE userId = ?",
    [userId]
  );

  if (existingRows.length > 0) {
    return existingRows[0].id;
  }

  const [userRows] = await db.execute(
    "SELECT id, roleId FROM users WHERE id = ?",
    [userId]
  );

  if (!userRows.length || Number(userRows[0].roleId) === 1) {
    return null;
  }

  const [insertResult] = await db.execute(
    "INSERT INTO employees (userId) VALUES (?)",
    [userId]
  );

  return insertResult.insertId;
};

const resolveAssignedEmployeeId = async (assignedEmployeeId) => {
  if (!assignedEmployeeId) {
    return null;
  }

  const [rows] = await db.execute(
    "SELECT id FROM employees WHERE id = ? OR userId = ?",
    [assignedEmployeeId, assignedEmployeeId]
  );

  if (rows.length > 0) {
    return rows[0].id;
  }

  const [userRows] = await db.execute(
    "SELECT id, roleId FROM users WHERE id = ? AND roleId = 2",
    [assignedEmployeeId]
  );

  if (!userRows.length) {
    return null;
  }

  const employeeId = await ensureEmployeeProfile(assignedEmployeeId);
  return employeeId;
};

exports.getTasks = async (user) => {
  if (user.roleId === 1) {
    const [rows] = await db.execute(
      "SELECT * FROM tasks ORDER BY createdAt DESC"
    );
    return rows;
  }

  const employeeId = await ensureEmployeeProfile(user.id);

  if (!employeeId) {
    return [];
  }

  const [rows] = await db.execute(
    "SELECT * FROM tasks WHERE assignedEmployeeId = ? ORDER BY createdAt DESC",
    [employeeId]
  );

  return rows;
};

exports.createTask = async (data) => {
  const {
    title,
    description,
    priority,
    status,
    startDate,
    dueDate,
    assignedEmployeeId,
  } = data;

  const resolvedAssignedEmployeeId = await resolveAssignedEmployeeId(assignedEmployeeId);

  return db.execute(
    `INSERT INTO tasks (title, description, priority, status, startDate, dueDate, assignedEmployeeId)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [title, description, priority, status, startDate, dueDate, resolvedAssignedEmployeeId]
  );
};

exports.updateTask = async (id, data) => {
  const {
    title,
    description,
    priority,
    status,
    startDate,
    dueDate,
    assignedEmployeeId,
  } = data;

  const resolvedAssignedEmployeeId = await resolveAssignedEmployeeId(assignedEmployeeId);

  return db.execute(
    `UPDATE tasks
     SET title = ?, description = ?, priority = ?, status = ?, startDate = ?, dueDate = ?, assignedEmployeeId = ?
     WHERE id = ?`,
    [title, description, priority, status, startDate, dueDate, resolvedAssignedEmployeeId, id]
  );
};

exports.deleteTask = async (id) => {
  return db.execute("DELETE FROM tasks WHERE id = ?", [id]);
};
