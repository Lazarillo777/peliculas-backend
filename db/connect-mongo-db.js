const mongoose = require('mongoose');

const getConnection = async () => {
    try {
        const url = 'mongodb+srv://lazarozapata:7Td3YgBPD81aBJ0V@cluster0.wsbs7r4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
        await mongoose.connect(url);
        console.log('MongoDB connected');
    } catch (error) {
        console.error('MongoDB connection error:', error);
    }
};

module.exports = {
    getConnection
};