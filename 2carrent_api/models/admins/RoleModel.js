const RoleModel = function () { };
const knex = require("../../config/knex.config");
const { generateToken } = require("../../middleware/auth");

RoleModel.getRole = async (req, result) => {
    try {
        const res = await knex.knex("roles").select('*');
        if (res) {
            result(null, res);
        } else {
            result("Roles not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};
RoleModel.getById = async (req, result) => {
    try {
        const id = req.params.id;
        const res = await knex.knex("roles").select('*').where('id', id);
        if (res) {
            result(null, res);
        } else {
            result("Roles not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};
RoleModel.create = async (req, result) => {
    try {
        const { name, name_th } = req.body;
        const res = await knex.knex("roles")
            .insert({
                name: name,
                name_th: name_th
            });
        if (res) {
            result(null, res);
        } else {
            result("Roles not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};
RoleModel.update = async (req, result) => {
    try {
        const id = req.params.id;
        const { name, name_th } = req.body;
        const res = await knex.knex("roles")
            .where('id', id)
            .update({
                name: name,
                name_th: name_th
            });
        if (res) {
            result(null, res);
        } else {
            result("Roles not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};
RoleModel.delete = async (req, result) => {
    try {
        const id = req.params.id;
        const res = await knex.knex("roles").where('id', id).delete();
        if (res) {
            result(null, res);
        } else {
            result("Roles not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};
RoleModel.setPermission = async (req, result) => {
    try {
        const id = req.params.id;
        const { permissions } = req.body;

        // ลบของเดิมก่อน
        await knex.knex("role_menu_permissions").where({ role_id: id }).del();

        // Loop ข้อมูลที่รับมา แล้ว insert เฉพาะที่ checked = true
        for (const [menuId, perms] of Object.entries(permissions)) {
            for (const [permKey, isChecked] of Object.entries(perms)) {
                if (isChecked) {

                    if (permKey) {
                        await knex.knex("role_menu_permissions").insert({
                            role_id: id,
                            menu_id: menuId,
                            permission_id: permKey,
                        });
                    }
                }
            }
        }

        result(null, { msg: "Insert success" });
    } catch (error) {
        result(error, null);
    }

}

module.exports = RoleModel;