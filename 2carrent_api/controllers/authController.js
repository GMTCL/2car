//old code form ไม่ใช้ครับ อันเก่าผมทำไว้เปลี่ยนไปใช้ google login กับ facebook
const User = require('../models/User');

// Register new user
exports.register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, phone } = req.body;
    
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'กรุณากรอกข้อมูลให้ครบถ้วน' 
      });
    }

    // Create new user instance
    const user = new User({
      first_name: firstName,
      last_name: lastName,
      email: email.toLowerCase(),
      password,
      phone
    });

    // Register user in database
    await user.register();
    
    // Generate JWT token
    const token = user.generateToken();

    // Return success response
    res.status(201).json({
      success: true,
      message: 'ลงทะเบียนเรียบร้อยแล้ว',
      token,
      user: {
        id: user.user_id,
        name: `${user.first_name} ${user.last_name}`,
        email: user.email,
        phone: user.phone
      }
    });
  } catch (error) {
    console.error('Register error:', error);

    if (error.message === 'อีเมลนี้ถูกใช้งานแล้ว') {
      return res.status(400).json({ 
        success: false, 
        message: 'อีเมลนี้ถูกใช้งานแล้ว กรุณาใช้อีเมลอื่น' 
      });
    }

    res.status(500).json({ 
      success: false, 
      message: 'เกิดข้อผิดพลาดในการลงทะเบียน กรุณาลองใหม่อีกครั้ง' 
    });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'กรุณากรอกอีเมลและรหัสผ่าน' 
      });
    }

    // Find user by email
    const user = await User.findByEmail(email.toLowerCase());
    
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' 
      });
    }

    // Verify password
    const isMatch = await user.authenticate(password);
    
    if (!isMatch) {
      return res.status(401).json({ 
        success: false, 
        message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' 
      });
    }

    // Generate JWT token
    const token = user.generateToken();

    // Return success response
    res.status(200).json({
      success: true,
      message: 'เข้าสู่ระบบสำเร็จ',
      token,
      user: {
        id: user.user_id,
        name: `${user.first_name} ${user.last_name}`,
        email: user.email,
        phone: user.phone
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ กรุณาลองใหม่อีกครั้ง' 
    });
  }
};

// Get current user profile
exports.getCurrentUser = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Find user by ID
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'ไม่พบข้อมูลผู้ใช้' 
      });
    }

    // Return user data
    res.status(200).json({
      success: true,
      user: {
        id: user.user_id,
        name: `${user.first_name} ${user.last_name}`,
        email: user.email,
        phone: user.phone
      }
    });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'เกิดข้อผิดพลาดในการดึงข้อมูลผู้ใช้' 
    });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, email, phone } = req.body;
    
    if (!name) {
      return res.status(400).json({ 
        success: false, 
        message: 'กรุณากรอกชื่อ-นามสกุล' 
      });
    }

    // Split name into first name and last name
    const nameParts = name.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ');

    // Find user by ID
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'ไม่พบข้อมูลผู้ใช้' 
      });
    }

    // Update user profile
    await user.updateProfile({
      first_name: firstName,
      last_name: lastName,
      phone
    });

    // Return updated user data
    res.status(200).json({
      success: true,
      message: 'อัปเดตข้อมูลผู้ใช้สำเร็จ',
      user: {
        id: user.user_id,
        name: `${user.first_name} ${user.last_name}`,
        email: user.email,
        phone: user.phone
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'เกิดข้อผิดพลาดในการอัปเดตข้อมูลผู้ใช้' 
    });
  }
};

// Change password
exports.changePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: 'กรุณากรอกรหัสผ่านปัจจุบันและรหัสผ่านใหม่' 
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ 
        success: false, 
        message: 'รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษร' 
      });
    }

    // Find user by ID
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'ไม่พบข้อมูลผู้ใช้' 
      });
    }

    // Change password
    await user.changePassword(currentPassword, newPassword);

    // Return success response
    res.status(200).json({
      success: true,
      message: 'เปลี่ยนรหัสผ่านสำเร็จ'
    });
  } catch (error) {
    console.error('Change password error:', error);
    
    if (error.message === 'รหัสผ่านปัจจุบันไม่ถูกต้อง') {
      return res.status(400).json({ 
        success: false, 
        message: 'รหัสผ่านปัจจุบันไม่ถูกต้อง' 
      });
    }
    
    res.status(500).json({ 
      success: false, 
      message: 'เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน' 
    });
  }
}; 