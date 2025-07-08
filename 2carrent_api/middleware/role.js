const jwt = require('jsonwebtoken');
require('dotenv').config();
const { UserRole, Methon } = require("../enum");
const knex = require("../config/knex.config");


const verifyRole = async (req, res, next) => {
  try {
  const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "กรุณาเข้าสู่ระบบ"
      });
    }

  const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
  req.user = decoded;
  const upperText = req.user.role.toUpperCase();
  const roleId = UserRole[upperText];
  const MethonID = Methon[req.method]
  // console.log(req.user, MethonID);

  // const data = await knex.knex("role_menu_permissions as rmp")
  //   .leftJoin("menus as m", "rmp.menu_id", "m.id")
  //   .select("rmp.*", "m.href as menu_href")
  //   .where({"rmp.role_id":  roleId})
  // .andWhere(function () {
  //   for (const cond of req.user.permission) {
  //     this.orWhere(function () {
  //       console.log(cond);

  //       this.where("rmp.role_id", cond.role_id)
  //         .andWhere("rmp.menu_id", cond.menu_id)
  //         .andWhere("rmp.permission_id", cond.permission_id);
  //     });
  //   }
  // });
  // console.log("data", data);
  // console.log("permission", req.user.permission);

    // Use the actual request path instead of trying to extract from authorization header
    const path = req.originalUrl.replace('/api/v1/', '');

  let data = await knex.knex("menus").where({
    href: path
  })

    if (!data || data.length === 0) {
      return res.status(403).json({
        success: false,
        message: "ไม่พบข้อมูลเมนูสำหรับเส้นทางนี้"
      });
    }

  const menuId = data[0].id;
  

  const filtered = req.user.permission.filter(p => p.menu_id === menuId && p.role_id === roleId && p.permission_id ===MethonID);
  console.log("roleId",roleId);
  console.log("path",path);
  console.log("MethonID",MethonID);
  
   console.log("menuId",menuId);
  // console.log(filtered);


  if (filtered.length > 0) {
    next()
  } else {
      res.status(403).json({
        success: false,
        message: "role ของคุณไม่มีสิทธิเข้าถึง"
      });
    }
  } catch (error) {
    console.error('Role verification error:', error);
    return res.status(401).json({
      success: false,
      message: "โทเค็นไม่ถูกต้องหรือหมดอายุ"
    });
  }

  //  const fromUrl = req.get("X-From-URL"); // อ่านจาก custom header
  //   console.log("Request came from:", fromUrl);
  //   console.log('Original URL:', req.originalUrl);
  //   console.log(req.method);


  // next()
};



module.exports = {
  verifyRole
};