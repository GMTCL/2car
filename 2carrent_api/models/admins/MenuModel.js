const MenuModel = function () { };
const knex = require("../../config/knex.config");

const UserRole = {
    ADMIN: 1,
    STAFF: 2,
    CUSTOMER: 3,
    MANAGER: 4,
    DRIVER: 5,
    RECEPTIONIST: 10,
};

MenuModel.getMenu = async (req, result) => {
    try {
        // const res = await knex.knex("menus").select('*');
        // const roleId = 2; // เปลี่ยนเป็น role_id ที่ต้องการ
        // const roleId =UserRole[req.user.role]
        //    console.log(req.user.role);
        const upperText = req.user.role.toUpperCase();
        console.log(UserRole[upperText]);
        const roleId = UserRole[upperText]
        const res = await knex.knex("role_menu_permissions as rmp")
            .leftJoin("menus as m", function () {
                this.on("rmp.menu_id", "=", "m.id")
                    .andOn("rmp.role_id", "=", knex.knex.raw("?", [roleId]));
            })
            .select(
                "m.id as id",
                "m.name as name",
                "m.href as href",
                "m.icon as icon"
            ).whereNotNull("m.id")
            .groupBy("m.id", "m.name", "m.href", "m.icon"); // ✅ ป้องกันเมนูซ้ำ
        if (res) {
            result(null, res);
        } else {
            result("Menu not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};

MenuModel.getMenuWithRolePermissions = async (req, result) => {
    try {
        const id = req.params.id;
        const rows = await knex.knex("menus as m")
            .leftJoin("role_menu_permissions as rmp", function () {
                this.on("m.id", "=", "rmp.menu_id")
                    .andOn("rmp.role_id", "=", knex.knex.raw("?", [id]));
            })
            .select(
                "m.id as menu_id",
                "m.name",
                "m.href",
                "m.icon",
                "m.parent_id",
                "m.sort",
                "rmp.permission_id"
            )
            .orderBy("m.sort", "asc");

        // ✅ แปลงข้อมูลเป็น array แบบรวม permission
        const menus = [];
        const menuMap = {}; // map เพื่อช่วยรวม

        rows.forEach(row => {
            if (!menuMap[row.menu_id]) {
                menuMap[row.menu_id] = {
                    menu_id: row.menu_id,
                    name: row.name,
                    href: row.href,
                    icon: row.icon,
                    parent_id: row.parent_id,
                    sort: row.sort,
                    permissions: [], // ✅ array
                };
                menus.push(menuMap[row.menu_id]);
            }
            if (row.permission_id && row.permission_id) {
                menuMap[row.menu_id].permissions.push(row.permission_id);
            }
        });

        result(null, menus);
    } catch (error) {
        result(error, null);
    }
};

MenuModel.addLocationMenu = async (req, result) => {
    try {
        // Check if location menu already exists
        const existingMenu = await knex.knex("menus")
            .where({ href: '/location' })
            .first();

        if (existingMenu) {
            result(null, { message: "Location menu already exists" });
            return;
        }

        // Get the highest sort value
        const [{ maxSort }] = await knex.knex("menus")
            .max('sort as maxSort');

        // Insert new location menu
        const [id] = await knex.knex("menus").insert({
            name: "Location",
            href: "/location",
            icon: "BuildingStorefrontIcon",
            parent_id: null,
            sort: (maxSort || 0) + 1
        });

        result(null, { id, message: "Location menu added successfully" });
    } catch (error) {
        result(error, null);
    }
};

module.exports = MenuModel;