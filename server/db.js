import mysql from 'mysql';

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  multipleStatements: true
});

connection.connect((err) => {
  if (err) {
    console.error('MySQL connection error:', err);
    return;
  }
  console.log('Connected to MySQL server.');

  const sql = `
    CREATE DATABASE IF NOT EXISTS cwcms;
    USE cwcms;

    CREATE TABLE IF NOT EXISTS Users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS Car (
        PlateNumber VARCHAR(50) PRIMARY KEY,
        DriverName VARCHAR(100)
    );

    CREATE TABLE IF NOT EXISTS Services (
        ServiceID INT AUTO_INCREMENT PRIMARY KEY,
        ServiceName VARCHAR(100),
        ServicePrice DECIMAL(10, 2)
    );  

    CREATE TABLE IF NOT EXISTS ServicePackage (
        RecordNumber INT AUTO_INCREMENT PRIMARY KEY,
        PlateNumber VARCHAR(50),
        ServiceID INT,
        Date DATE,
        FOREIGN KEY (PlateNumber) REFERENCES Car(PlateNumber) ON DELETE CASCADE,
        FOREIGN KEY (ServiceID) REFERENCES Services(ServiceID) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS Payment (
        PaymentID INT AUTO_INCREMENT PRIMARY KEY,
        PlateNumber VARCHAR(50),
        AmountPaid DECIMAL(10, 2),
        PaymentDate DATE,
        FOREIGN KEY (PlateNumber) REFERENCES Car(PlateNumber) ON DELETE CASCADE
    );

    -- Insert default user (admin / admin)
    INSERT IGNORE INTO Users (username, password) VALUES ('admin', '$2b$10$tLa3w1Olsa5wKvgQNXWlvO0LtLYGqvwuXvykVBOimoAWHt3pLlFW.');

    -- Insert default package
    INSERT INTO Services (ServiceName, ServicePrice)
    SELECT 'Basic Wash', 5000
    WHERE NOT EXISTS (SELECT 1 FROM Services WHERE ServiceName = 'Basic Wash');

    -- Insert default service package
    INSERT INTO ServicePackage (PlateNumber, ServiceID, Date)
    SELECT 'KAD 444K', 1, '2022-01-01'
    WHERE NOT EXISTS (SELECT 1 FROM ServicePackage WHERE PlateNumber = 'KAD 444K');
  `;

  connection.query(sql, (err, results) => {
    if (err) console.error('Error initializing database:', err);
    else console.log('Database and tables initialized.');
  });
});

let pool;

export const query = (sql, values) => {
  return new Promise((resolve, reject) => {
    if (!pool) {
      pool = mysql.createPool({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'CWSMS'
      });
    }
    pool.query(sql, values, (error, elements) => {
      if (error) {
        return reject(error);
      }
      return resolve(elements);
    });
  });
};
