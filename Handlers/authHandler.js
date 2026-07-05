const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/database");

const getUserTableColumns = async () => {
  const [columns] = await db.execute("SHOW COLUMNS FROM users");
  return columns.map((column) => column.Field);
};

const findUserByIdentifier = async (identifier) => {
  const columns = await getUserTableColumns();
  const candidateColumns = [
    "email",
    "emailAddress",
    "userEmail",
    "username",
    "userName",
    "user_name",
  ];

  const identifierColumn = candidateColumns.find((column) => columns.includes(column));

  if (!identifierColumn) {
    return { user: null, identifierColumn: null };
  }

  const [rows] = await db.execute(
    `SELECT * FROM users WHERE ${identifierColumn} = ?`,
    [identifier]
  );

  return { user: rows[0] || null, identifierColumn };
};

exports.register = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      confirmPassword,
      roleId,
      department,
      designation,
    } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Passwords do not match",
      });
    }

    const { user: existingUser } = await findUserByIdentifier(email);

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const normalizedRoleId = Number(roleId || 2);
    const columns = await getUserTableColumns();
    const identityColumn = [
      "email",
      "emailAddress",
      "userEmail",
      "username",
      "userName",
      "user_name",
    ].find((column) => columns.includes(column));

    const insertColumns = ["fullName"];
    const insertValues = [fullName];

    if (identityColumn) {
      insertColumns.push(identityColumn);
      insertValues.push(email);
    }

    insertColumns.push("passwordHash", "roleId");
    insertValues.push(passwordHash, normalizedRoleId);

    if (columns.includes("department")) {
      insertColumns.push("department");
      insertValues.push(department || null);
    }

    if (columns.includes("designation")) {
      insertColumns.push("designation");
      insertValues.push(designation || null);
    }

    const placeholders = insertColumns.map(() => "?").join(", ");
    await db.execute(
      `INSERT INTO users (${insertColumns.join(", ")}) VALUES (${placeholders})`,
      insertValues
    );

    res.status(201).json({
      message: "User registered successfully",
      user: {
        fullName,
        email,
        roleId: normalizedRoleId,
        department: department || null,
        designation: designation || null,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const { user, identifierColumn } = await findUserByIdentifier(email);

    if (!user) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const match = await bcrypt.compare(
      password,
      user.passwordHash || user.password || user.password_hash
    );

    if (!match) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const normalizedEmail =
      user[identifierColumn] ||
      user.email ||
      user.username ||
      user.userName ||
      user.user_name ||
      user.emailAddress ||
      user.userEmail ||
      email;

    let employeeId = null;

    try {
      const [employeeRows] = await db.execute(
        "SELECT id FROM employees WHERE userId = ?",
        [user.id]
      );

      if (employeeRows.length > 0) {
        employeeId = employeeRows[0].id;
      } else if (Number(user.roleId || user.role_id || user.role || 2) === 2) {
        const [insertResult] = await db.execute(
          "INSERT INTO employees (userId) VALUES (?)",
          [user.id]
        );
        employeeId = insertResult.insertId;
      }
    } catch (error) {
      employeeId = null;
    }

    const token = jwt.sign(
      {
        id: user.id,
        roleId: user.roleId || user.role_id || user.role || 2,
        employeeId,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      token,
      user: {
        ...user,
        email: normalizedEmail,
        department: user.department || null,
        designation: user.designation || null,
        employeeId,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};