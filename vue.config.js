module.exports = {
  pages: {
    index: {
      entry: 'src/main.js',
      template: 'index.html',
      title: 'NUL',
  }
   
},
    css: {
      loaderOptions: {
        sass: {
          data: `@import "@/assets/styles/_variables.scss";`,
        }
      }
    },
    pwa: {
    
    
      iconPaths: {
  
  
          favicon32: 'https://nul.org/sites/default/files/favicon.ico',
          favicon16: 'https://nul.org/sites/default/files/favicon.ico',
          appleTouchIcon: 'https://nul.org/sites/default/files/favicon.ico',
          maskIcon: 'https://nul.org/sites/default/files/favicon.ico',
          msTileImage: 'https://nul.org/sites/default/files/favicon.ico'
      }
  }
};