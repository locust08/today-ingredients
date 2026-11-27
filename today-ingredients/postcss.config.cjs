// Write CSS in Figma pixels; converted to rem (px / 16) at build so the whole
// layout scales from the 1920px design. 1px hairlines stay px. Media query
// values are not converted.
module.exports = {
  plugins: {
    'postcss-pxtorem': {
      rootValue: 16,
      propList: ['*'],
      minPixelValue: 1.5,
      mediaQuery: false,
      selectorBlackList: ['html'],
    },
  },
};
