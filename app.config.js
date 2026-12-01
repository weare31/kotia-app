const baseConfig = require("./app.json").expo;

module.exports = () => {
  const baseUrl = process.env.EXPO_BASE_URL || "";
  return {
    ...baseConfig,
    experiments: {
      ...(baseConfig.experiments || {}),
      ...(baseUrl ? { baseUrl } : {}),
    },
  };
};
