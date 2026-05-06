const routes = require('../utils/route');

function findRouteByName(name) {   
  for (const group in routes) {
    for (const key in routes[group]) {
      if (routes[group][key].name === name) {
        return routes[group][key].path;
      }
    }
  }
  return null;
}

/**
 * Generate URL from route name and params
 * @param {string} name - Route name (e.g. 'psp.verify')
 * @param {object} params - Params to inject into route
 * @returns {string} URL string
 */
function route(name, params = {}) {
  let path = findRouteByName(name);
  if (!path) throw new Error(`Route name "${name}" not found`);

  const query = {};

  // Replace route params like :id, :slug, etc.
  for (const key in params) {
    const token = `:${key}`;
    if (path.includes(token)) {
      path = path.replace(token, encodeURIComponent(params[key]));
    } else {
      query[key] = params[key]; // leftover → query param
    }
  }

  // Build query string
  const queryString = new URLSearchParams(query).toString();
  return queryString ? `${path}?${queryString}` : path;
}

module.exports = route;