const packageModel = function () { };
const knex = require("../../config/knex.config");
const table = "packages"
const baseUrl = process.env.BASE_IMG;

packageModel.getPackage = async (req, result) => {
    try {

        let col = ["*"];
        let res = await knex.knex(table)
            .select(col)
            .where("is_deleted", 0)
        if (res) {
            result(null, res);
        } else {
            result("Pacakge not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};

packageModel.createPackage = async (req, result) => {
    try {
        const { name, price, details } = req.body;

        const resp = await knex.knex(table).insert({
            name: name,
            price: price,
            details: details,
            is_deleted: 0,
        });

        if (resp) {
            result(null, resp);
        } else {
            result("Pacakge not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};

packageModel.updatePackage = async (req, result) => {
    try {
        const id = req.params.id;
        const { name, price, details } = req.body;
        console.log(id);

        const resp = await knex.knex(table)
            .where('id', id)
            .update({
                name: name,
                price: price,
                details: details,
                is_deleted: 0,
            });

        if (resp) {
            result(null, resp);
        } else {
            result("Pacakge not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};

packageModel.getById = async (req, result) => {
    try {
        const id = req.params.id;

        let col = ["*"];
        let res = await knex.knex(table)
            .select(col)
            .where("id", id)
            .where("is_deleted", 0)
        if (res) {
            result(null, res);
        } else {
            result("Pacakge not found", null);
        }
    } catch (error) {
        result(error, null);
    }
}

packageModel.deletedPackage = async (req, result) => {
    try {
        const id = req.params.id;

        let res = await knex.knex(table)
            .update({
                is_deleted: 1
            })
            .where("id", id)
        if (res) {
            result(null, res);
        } else {
            result("Pacakge not found", null);
        }
    } catch (error) {
        result(error, null);
    }
}

module.exports = packageModel;