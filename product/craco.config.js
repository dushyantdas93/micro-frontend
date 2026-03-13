const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.output.publicPath = "auto";
      webpackConfig.plugins.push(
        new ModuleFederationPlugin({
          name: "product",
          filename: "remoteEntry.js",
          exposes: {
            "./Product": "./src/App"
          },
          shared: {
            react: { singleton: true, eager: true },
            "react-dom": { singleton: true, eager: true },
            "react-router-dom": { singleton: true, eager: true }
          }
        })
      );
      return webpackConfig;
    }
  },
  devServer: (devServerConfig) => {
    devServerConfig.headers = {
      "Access-Control-Allow-Origin": "*",
    };
    return devServerConfig;
  }
};