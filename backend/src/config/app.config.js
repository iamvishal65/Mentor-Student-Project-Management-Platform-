const { getEnv } =require ("../utils/get-env");

const appConfig = () => ({
  NODE_ENV: getEnv("NODE_ENV", "development"),
  PORT: getEnv("PORT", "5000"),
  BASE_PATH: getEnv("BASE_PATH", "/api"),
  MONGODB_URL: getEnv("MONGO_URI", ""),

  SESSION_SECRET: getEnv("SESSION_SECRET"),
  SESSION_EXPIRES_IN: getEnv("SESSION_EXPIRES_IN"),

  GITHUB_CLIENT_ID: getEnv("GITHUB_CLIENT_ID"),
  GITHUB_CLIENT_SECRET: getEnv("GITHUB_CLIENT_SECRET"),
  GITHUB_REDIRECT_URI: getEnv("GITHUB_REDIRECT_URI"),
  GITHUB_TOKEN:getEnv("GITHUB_TOKEN"),
  GITHUB_TOKEN_ENC_KEY:getEnv("GITHUB_TOKEN_ENC_KEY"),

  CLIENT_URL: getEnv("CLIENT_URL", "localhost"),
});

module.exports= appConfig();