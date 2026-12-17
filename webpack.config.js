/* eslint-disable global-require */
/* eslint-disable new-cap */
/* eslint-disable no-unused-vars */
const TerserPlugin = require('terser-webpack-plugin');
const miniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const sassParser = require('sass');

const distDir = '../dist';
// The last entry is the one that gets exported.
const sliderm = ['./src/assets/scss/index.scss', './src/index.ts'];

module.exports = (env, argv) => ({
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        extractComments: false,
      }),
      new CssMinimizerPlugin(),
    ],
  },
  entry: {
    sliderm,
    'sliderm-lightbox': {
      import: ['./src/assets/scss/lightbox.scss', './src/lightbox/index.ts'],
      library: { name: 'SlidermLightbox', type: 'umd', export: 'default' },
    },
    'sliderm-effects': {
      import: './src/effects/index.ts',
      library: { name: 'SlidermEffects', type: 'umd', export: 'default' },
    },
  },
  output: {
    filename: `${distDir}/js/[name].js`,
    library: { name: 'Sliderm', type: 'umd', export: 'default' },
    globalObject: "typeof self !== 'undefined' ? self : this",
  },
  resolve: { extensions: ['.ts', '.js'] },
  module: {
    rules: [
      {
        test: /\.ts$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'babel-loader',
            options: {
              presets: [
                ['@babel/preset-env', { targets: { esmodules: true } }],
                '@babel/preset-typescript',
              ],
            },
          },
        ],
      },
      {
        test: /\.(ttf|eot|svg|otf|gif|png|jpg|woff|woff2)(\?v=[0-9]\.[0-9]\.[0-9])?$/,
        loader: 'url-loader',
      },
      {
        test: /\.css|sass|scss$/,
        use: [
          {
            loader: miniCssExtractPlugin.loader,
          },
          {
            loader: 'css-loader',
          },
          {
            loader: 'sass-loader',
            options: {
              implementation: sassParser,
              sassOptions: { outputStyle: 'expanded' },
            },
          },
        ],
      },
    ],
  },
  plugins: [
    new miniCssExtractPlugin({
      filename: `${distDir}/css/[name].css`,
    }),
  ],
});
