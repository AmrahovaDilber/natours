const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());
const tours = JSON.parse(fs.readFileSync(`${__dirname}/dev-data/data/tours-simple.json`));
//To get all tours
app.get('/api/v1/tours', (req, res) => {
    res.status(200).json({
        status: "success",
        data: {
            tours: tours
        }
    });
})

//To get a specific tour by ID
app.get('/api/v1/tours/:id', (req, res) => {
    const id = req.params.id * 1;
    const tour = tours.find(el => el.id === id)
    res.json({
        status: "success",
        data: {
            tour
        }
    })
})

//To create a new tour
app.post('/api/v1/tours', (req, res) => {
    const newTour = {
        id: tours[tours.length - 1].id + 1,
        ...req.body
    };

    tours.push(newTour);

    fs.writeFile(
        `${__dirname}/dev-data/data/tours-simple.json`,
        JSON.stringify(tours),
        (err) => {
            if (err) {
                return res.status(500).json({
                    status: 'error',
                    message: 'Could not save tour'
                });
            }

            res.status(201).json({
                status: 'success',
                data: {
                    newTour
                }
            });
        }
    );
});

//To delete a tour by ID
app.delete('/api/v1/tours/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = tours.findIndex(el => el.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: "fail",
            message: "Tour not found"
        });
    }

    tours.splice(index, 1);

    fs.writeFile(
        `${__dirname}/dev-data/data/tours-simple.json`,
        JSON.stringify(tours),
        (err) => {
            if (err) {
                return res.status(500).json({
                    status: "error",
                    message: "Could not delete tour"
                });
            }

            res.status(204).json({
                status: "success",
                data: null
            });
        }
    );
});

app.patch('/api/v1/tours/:id', (req, res) => {
    const id = req.params.id * 1;
    const index = tours.findIndex(el => el.id === id);
    if (index !== -1) {
        const updatedTour = { ...tours[index], ...req.body };
        tours[index] = updatedTour;
        fs.writeFile(`${__dirname}/dev-data/data/tours-simple.json`, JSON.stringify(tours));
        res.status(200).json({
            status: "success",
            data: {
                tour: updatedTour
            }
        });
    } else {
        res.status(404).json({
            status: "fail",
            message: "Tour not found"
        });
    }

})
app.listen(3000, () => {
    console.log('App running on port 3000...')
})