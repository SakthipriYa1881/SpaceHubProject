'use strict';

/**
 * moon-planet service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::moon-planet.moon-planet');
