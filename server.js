const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config({ path: './config.env' });
const app = require('./app');


const PORT = process.env.PORT || 3000;

const DB = process.env.DATABASE;

mongoose
  .connect(DB)
  .then(() => console.log('DB connection successful!'))
  .catch(err => console.error('DB connection error:', err));


const server = app.listen(PORT, () => {
  console.log(`App running on port ${PORT}...`);
});

// Handle unhandled promise rejections and uncaught exceptions
process.on('unhandledRejection', err => {
  console.error('UNHANDLED REJECTION 💥 Shutting down...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

process.on('uncaughtException', err => {
  console.error('UNCAUGHT EXCEPTION 💥 Shutting down...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});


// project/
// ├── app.js
// └── math.js

const math = require("./math");

//In nodejs we have global objects:they are objects and functions whhich are globally available
console.log(global)
console.log(process)//
console.log(__dirname)
console.log(__filename)
setInterval(() => {
  console.log('This runs every 1 second.');
}, 1000);
setImmediate(() => {
  console.log('This runs immediately after the current event loop phase.');
});

setTimeout(() => {
  console.log('This runs after 1 second.');
}, 1000);


//Module system
//Module.exports, require
//sync codes,cached

//export import
//async code

global.message = 'Hello, world!';
console.log(global)
console.log(process)
setTimeout(() => {
  console.log('This runs after 1 second.');
}, 1000);
setInterval(() => {
  console.log('This runs every 1 second.');
}, 1000);

setImmediate(() => {
  console.log('This runs immediately after the current event loop phase.');
});




const path = require("path");

const filePath = "/home/user/project/index.js";

console.log(path.parse(filePath));

// {
//   ext:'.js',
//   base:'index.js',
//   dir:'/home/user/project',
//   root:'/',
//   name:'index'
// }

console.log(path.isAbsolute('/home/user/file.txt'))
console.log(path.isAbsolute(''));


//path,fs
//fs i a file system it allows us to work with files in nodejs
const fs = require("fs");
fs.readFile('index.html', 'utf-8', (err, data) => {
  if (err) throw err;
  console.log(data);
});//to read

fs.writeFile('index.html', 'Hello World', 'utf-8', (err) => {
  if (err) throw err;
}); //to replace the content of the file

fs.appendFile('index.html', 'Appended content', 'utf-8', (err) => {
  if (err) throw err;
});//to add to the exsiting file
fs.unlink('index.html')//to remove
fs.mkdir('newDir') //create a new folder

fs.writeFile('test.txt', 'Hello', (err) => {
  if (err) throw err;
  console.log('Done')
})


fs.promises.readFile('test.txt', 'utf8').then(data => console.log(data)).catch(err => console.log(err))

fs.readFile('test.txt', 'utf-8', (err, data) => {
  if (err) throw err;
  console.log(data);
});

async function read() {
  console.log('A')
  const data = await fs.promises.readFile('test.txt', 'utf-8');
  console.log(data);
}
read();

const data = await fs.promises.readFile();

fs.readFile('test.txt', 'utf-8', (err, data) => {
  console.log(data)
})

await fs.promises.readFile('test.txt', 'utf-8')
const fileData = await fs.promises.readFile('test.txt', 'utf-8');
console.log(fileData);


async function save() {
  await fs.promises.writeFile('test.txt', 'Hello')

}
save();

