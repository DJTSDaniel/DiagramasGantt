const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  // Modo de desarrollo (cambia a 'production' para el build final)
  mode: 'development',
  
  // Punto de entrada de la aplicación
  entry: './src/index.js',
  
  // Configuración de salida
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    clean: true, // Limpia la carpeta dist antes de cada build
    publicPath: '/', // Importante para React Router
  },
  
  // Configuración del servidor de desarrollo
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    port: 3000, // Puerto del servidor el profesor lo puso en 8080
    open: true, // Abrir navegador automáticamente
    hot: true, // Habilitar Hot Module Replacement (HMR)
    historyApiFallback: true, // Aplicaciones SPA
  },
  // Módulos y reglas para procesar archivos
  module: {
    rules: [
      {
        // Para archivos .js y .jsx
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react']
          }
        }
      },
      {
        // Para archivos CSS
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      },
      {
        // Para imágenes
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'assets/images/[name][ext]' // Organiza en dist/assets/images/
        }
      },
      {
        // Para fuentes
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: 'asset/resource',
      },
    ]
  },
  
  // Plugins
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html',
      filename: 'index.html',
      inject: 'body', // Inyecta el bundle en el body
      favicon: './public/favicon.png', // Si tienes favicon
    }),
    new CopyWebpackPlugin({
      patterns: [
        {from: 'public/imagenes/imgDG.png', to: 'imgDG.png' },
        {from: 'public/imagenes/imgDG2.png', to: 'imgDG2.png' }
      ]
    })
  ],
  
  // Resolución de extensiones
  resolve: {
    extensions: ['.js', '.jsx'],
    alias: {
      // Alias para importaciones más cortas
      '@components': path.resolve(__dirname, 'src/components'),
      '@pages': path.resolve(__dirname, 'src/components/paginas'),
      '@services': path.resolve(__dirname, 'src/components/servicios'),
      '@utils': path.resolve(__dirname, 'src/utils'),
    }
  },
  
  // Opciones de desarrollo
  devtool: 'source-map', // Para mejor debugging
};

