module.exports = {
  default: {
    paths: ['features/*.feature'],
    require: ['stepDefinitions/*.js'],
    format: ['progress', 'allure-cucumberjs/reporter'],
    formatOptions: {
      resultsDir: 'allure-results',
      // app defects are grouped in the Allure "Categories" tab
      categories: [
        { name: 'App defects', messageRegex: '[\\s\\S]*(has no \\* mark|Home terminal node|button is not working|Continue with SSO failed|accounts\\.google|Sign in to RouteIQ is not shown)[\\s\\S]*', matchedStatuses: ['failed', 'broken'] },
        { name: 'Other failures', matchedStatuses: ['failed', 'broken'] },
      ],
    },
    forceExit: true,
  },
};
