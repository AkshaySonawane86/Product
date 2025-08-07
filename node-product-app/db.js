const mysql = require('mysql2');
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Akki#0987',
  database: 'machine_test_db'
});
connection.connect((err) => {
  if (err) throw err;
  console.log('Connected to MySQL!');
});
module.exports = connection;