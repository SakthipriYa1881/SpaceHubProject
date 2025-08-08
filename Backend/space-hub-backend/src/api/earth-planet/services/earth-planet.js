'use strict';

/**
 * earth-planet service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::earth-planet.earth-planet');
