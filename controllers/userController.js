const fs = require('fs');
const users = JSON.parse(fs.readFileSync(`${__dirname}/dev-data/data/users.json`));
const getAllUsers = (req, res) => {
    res.status(200).json({
        status: "success",
        data: {
            users: users
        }
    });
}

const getUser = (req, res) => {
    const id = req.params.id * 1;
    const user = users.find(el => el.id === id)
    res.json({
        status: "success",
        data: {
            user: user
        }
    });
}
const createUser = (req, res) => {
    const newUser = {
        id: users[users.length - 1].id + 1,
        ...req.body
    };
    users.push(newUser);

    fs.writeFile(
        `${__dirname}/dev-data/data/users.json`,
        JSON.stringify(users),
        (err) => {
            if (err) {
                return res.status(500).json({
                    status: 'error',
                    message: 'Could not save user'
                });
            }

            res.status(201).json({
                status: 'success',
                data: {
                    newUser
                }
            });
        }
    );
}

const updateUser = (req, res) => {
    const id = Number(req.params.id);
    const user = users.find(el => el.id === id);
    if (!user) {
        return res.status(404).json({
            status: "fail",
            message: "User not found"
        });
    }

    Object.assign(user, req.body);

    fs.writeFile(
        `${__dirname}/dev-data/data/users.json`,
        JSON.stringify(users),
        (err) => {
            if (err) {
                return res.status(500).json({
                    status: "error",
                    message: "Could not update user"
                });
            }

            res.status(200).json({
                status: "success",
                data: {
                    user
                }
            });
        }
    );
}
const deleteUser = (req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(el => el.id === id);
    if (index === -1) {
        return res.status(404).json({
            status: "fail",
            message: "User not found"
        });
    }

    users.splice(index, 1);

    fs.writeFile(
        `${__dirname}/dev-data/data/users.json`,
        JSON.stringify(users),
        (err) => {
            if (err) {
                return res.status(500).json({
                    status: "error",
                    message: "Could not delete user"
                });
            }

            res.status(204).json({
                status: "success",
                data: null
            });
        }
    );
}

module.exports = {
    getAllUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
}