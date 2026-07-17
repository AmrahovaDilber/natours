//Refactor code
const fs = require('fs');
const tours = JSON.parse(fs.readFileSync(`${__dirname}/dev-data/data/tours-simple.json`));
const checkId = (req, res, next, val) => {
    console.log(`Tour id is: ${val}`);
    const id = Number(req.params.id);
    if (id > tours.length) {
        return res.status(404).json({
            status: "fail",
            message: "Invalid ID"
        });
    }
    next();
}
const getAllTours = (req, res) => {
    res.status(200).json({
        status: "success",
        data: {
            tours: tours
        }
    });
}


const getTour = (req, res) => {
    const id = req.params.id * 1;
    const tour = tours.find(el => el.id === id)
    res.json({
        status: "success",
        data: {
            tour
        }
    })
}

const createTour = (req, res) => {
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
}

const deleteTour = (req, res) => {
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
}

const updateTour = (req, res) => {
    const id = req.params.id * 1;
    const index = tours.findIndex(el => el.id === id);
    if (index !== -1) {
        const updatedTour = { ...tours[index], ...req.body };
        tours[index] = updatedTour;
        fs.writeFile(
            `${__dirname}/dev-data/data/tours-simple.json`,
            JSON.stringify(tours),
            (err) => {
                if (err) {
                    return res.status(500).json({
                        status: "error",
                        message: "Could not update tour"
                    });
                }

                res.status(200).json({
                    status: "success",
                    data: {
                        tour: updatedTour
                    }
                });
            }
        );
    } else {
        res.status(404).json({
            status: "fail",
            message: "Tour not found"
        });
    }

}
module.exports = {
    getAllTours,
    getTour,
    createTour,
    updateTour,
    deleteTour,
    checkId
}