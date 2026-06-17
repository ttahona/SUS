/**
 * SUS Platform — SQLite CLI Helper
 * Run queries:  npx tsx scripts/query.ts "SELECT * FROM users"
 * Modify data:  npx tsx scripts/query.ts "DELETE FROM messages WHERE id = 'msg_1'"
 */
import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "sus.db");

const sql = process.argv[2];
if (!sql) {
  console.error("\x1b[31mError: Please provide an SQL statement enclosed in quotes.\x1b[0m");
  console.log("\nUsage examples:");
  console.log('  \x1b[36mnpx tsx scripts/query.ts "SELECT * FROM users"\x1b[0m');
  console.log('  \x1b[36mnpx tsx scripts/query.ts "INSERT INTO skills (id, name, category) VALUES (\'sk_rust\', \'Rust\', \'Engineering\')"\x1b[0m');
  console.log('  \x1b[36mnpx tsx scripts/query.ts "DELETE FROM exchanges WHERE id = \'ex_15\'"\x1b[0m');
  process.exit(1);
}

try {
  const db = new Database(DB_PATH);
  db.pragma("foreign_keys = ON");
  
  const trimmedSql = sql.trim().toUpperCase();
  const statement = db.prepare(sql);

  if (trimmedSql.startsWith("SELECT")) {
    const rows = statement.all();
    if (rows.length === 0) {
      console.log("\nNo rows returned.\n");
    } else {
      console.log(`\nReturned ${rows.length} rows:\n`);
      console.table(rows);
    }
  } else {
    const info = statement.run();
    console.log("\n\x1b[32mStatement executed successfully!\x1b[0m");
    console.log(`Changes: ${info.changes} rows modified`);
    console.log(`Last Insert Row ID: ${info.lastInsertRowid}\n`);
  }
  db.close();
} catch (error: any) {
  console.error("\n\x1b[31mSQL Error:\x1b[0m", error.message, "\n");
}
