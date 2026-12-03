/// server ko hmne create kiya app.js mai ose import krke edr er server ko start krengy 

const app = require('./src/app');

app.listen(3000, () => {
  console.log("server is running on port number 3000");
});