require('./models/db');
const User = require('./models/user');

async function seedAdmin() {
    const exists = await User.findOne({ username: 'admin' });
    if (exists) {
        console.log('Admin user already exists');
        process.exit();
    }

    const admin = new User({
        username: 'admin',
        password: 'admin123'
    });

    await admin.save();
    console.log('Admin user created: admin / admin123');
    process.exit();
}

seedAdmin();
