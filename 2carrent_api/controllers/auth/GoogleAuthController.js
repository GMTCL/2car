const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const Model = require('../../models/auth/UserModels');
const jwt = require('jsonwebtoken');

exports.googleAuth = async (req, res) => {
    try {
        const { token, userInfo } = req.body;
        
        if (!token || !userInfo) {
            return res.status(400).send({
                status: false,
                msg: 'ข้อมูลไม่ครบถ้วน'
            });
        }

        // Verify Google token
        try {
            const ticket = await client.verifyIdToken({
                idToken: token,
                audience: process.env.GOOGLE_CLIENT_ID
            });

            const payload = ticket.getPayload();
            if (payload.email !== userInfo.email) {
                return res.status(400).send({
                    status: false,
                    msg: 'อีเมลไม่ตรงกัน'
                });
            }
        } catch (error) {
            console.error('Token verification error:', error);
            return res.status(401).send({
                status: false,
                msg: 'ไม่สามารถยืนยันตัวตนได้'
            });
        }

        // Check if user exists
        let user = await Model.findByEmail(userInfo.email);

        if (!user) {
            // Create new user if doesn't exist
            const newUser = {
                email: userInfo.email,
                first_name: userInfo.firstName,
                last_name: userInfo.lastName,
                profile_image: userInfo.profileImage,
                password: Math.random().toString(36).slice(-8), // Generate random password
                is_google_user: 1
            };

            user = await Model.create(newUser);
        }

        // Generate JWT token
        const jwtToken = jwt.sign(
            { 
                id: user.id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(200).send({
            status: true,
            response: {
                token: jwtToken,
                user: {
                    id: user.id,
                    email: user.email,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    profile_image: user.profile_image,
                    role: user.role
                }
            }
        });

    } catch (error) {
        console.error('Google auth error:', error);
        res.status(500).send({
            status: false,
            msg: 'เกิดข้อผิดพลาดในการยืนยันตัวตนด้วย Google'
        });
    }
}; 