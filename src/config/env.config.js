import dotenv from "dotenv";

dotenv.config();

const config = {
    dbUrl : process.env.MONGO_URI,
    port : process.env.PORT,
}

export default config;