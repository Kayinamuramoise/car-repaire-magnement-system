import mysql from 'mysql';

const c = mysql.createConnection({host:'localhost',user:'root',password:'',database:'CWSMS'});
c.connect();
c.query('UPDATE Users SET password=? WHERE username=?', ['$2b$10$tLa3w1Olsa5wKvgQNXWlvO0LtLYGqvwuXvykVBOimoAWHt3pLlFW.', 'admin'], (err) => {
  if(err) throw err;
  console.log('Fixed password properly');
  c.end();
});
