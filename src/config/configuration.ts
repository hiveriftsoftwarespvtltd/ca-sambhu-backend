export default () => ({
  port: parseInt(process.env.PORT, 10) || 5000,
  database: {
    uri: process.env.MONGO_URI || process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ca_sambhu_db",
  },
  jwt: {
    secret: process.env.JWT_ACCESS_SECRET || process.env.JWT_SECRET || "ca_sambhu_super_secret_jwt_key_2026",
    expiresIn: process.env.ACCESS_TOKEN_TTL || process.env.JWT_EXPIRATION || "7d",
  },
  admin: {
    email: process.env.ADMIN_EMAIL || "admin@shambhukumar.co.in",
    password: process.env.ADMIN_PASSWORD || "admin123",
    name: process.env.ADMIN_NAME || "CA Shambhu Kumar Admin",
  },
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:5173",
  environment: process.env.NODE_ENV || "development",
});
