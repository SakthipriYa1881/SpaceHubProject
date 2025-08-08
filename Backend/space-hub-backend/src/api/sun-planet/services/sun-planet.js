'use strict';

/**
 * sun-planet service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::sun-planet.sun-planet');
