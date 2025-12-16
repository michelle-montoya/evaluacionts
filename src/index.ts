import dotenv from 'dotenv';
import app from './app';
import { testConnection } from './config/db';

dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
try {
    await testConnection();
    
    app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📚 API Documentation: http://localhost:${PORT}`);
    });
} catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
}
};

startServer();