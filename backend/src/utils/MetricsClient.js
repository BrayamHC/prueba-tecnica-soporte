const Logger = require('../config/Logger');

/**
 * Mock metrics client that simulates a CloudWatch custom metric
 * (loosely inspired by the Embedded Metric Format / EMF). In production
 * this would publish via AWS.CloudWatch().putMetricData(...) or EMF logs.
 */
const increment = async (metricName, dimensions = {}) => {
    Logger.info('metric_incremented', { metricName, dimensions, value: 1 });
};

module.exports = { increment };
