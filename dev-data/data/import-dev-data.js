const dotenv = require('dotenv');

const fs = require('fs');
dotenv.config({ path: './config.env' });

const mongoose = require('mongoose');
const Tour = require('../../models/tourModel');
const app = require('../../app');



const PORT = process.env.PORT || 3000;

const DB = process.env.DATABASE;

mongoose
    .connect(DB)
    .then(() => console.log('DB connection successful!'));

const tours = JSON.parse(fs.readFileSync(`${__dirname}/tours-simple.json`, 'utf-8'));

const importData = async () => {
    try {
        await Tour.create(tours);

    } catch (err) {
        res.status(400).json({
            status: "fail",
            message: err.message
        });
    }
}

const deleteData = async () => {
    try {
        await Tour.deleteMany();
        process.exit();
    } catch (err) {
        console.log(err);
        process.exit(1);
    }
}

if (process.argv[2] === '--import') {
    importData();
} else if (process.argv[2] === '--delete') {
    deleteData();
}
app.listen(PORT, () => {
    console.log(`App running on port ${PORT}...`);
});
