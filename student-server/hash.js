const mysql = require('mysql2');
const bcrypt = require('bcrypt');

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "school_lms"
});

db.connect(async (err) => {
  if (err) {
    console.error("Connection failed:", err);
    return;
  }
  console.log("Connected to database. Hashing passwords...");

  try {
    // Fetch all users
    const [users] = await db.promise().query("SELECT id, email, password FROM users");

    for (const user of users) {
      let plainPassword = user.password;

      // Optional: If you want to make sure everyone with '123' gets a secure hash, 
      // or if their current string is already hashed, we handle it safely:
      if (!plainPassword.startsWith('$2b$')) {
        const hashedPassword = await bcrypt.hash(plainPassword, 10);
        
        await db.promise().query(
          "UPDATE users SET password = ? WHERE id = ?",
          [hashedPassword, user.id]
        );
        console.log(`Successfully hashed password for: ${user.email} (Original: ${plainPassword})`);
      }
    }

    console.log("All passwords have been successfully hashed!");
    process.exit();
  } catch (error) {
    console.error("Error hashing passwords:", error);
    process.exit(1);
  }
});