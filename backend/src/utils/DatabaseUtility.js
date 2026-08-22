const pool = require('../config/mysql-connection');

/**
 * Run a plain parametrized query against the pool.
 * @param {string} query
 * @param {Array<any>} params
 * @returns {Promise<any>}
 */
const executeQuery = (query, params = []) => new Promise((resolve, reject) => {
    pool.query(query, params, (err, results) => {
        if (err) return reject(err);
        resolve(results);
    });
});

/**
 * Call a stored procedure by name with positional params.
 * @param {string} name
 * @param {Array<any>} params
 */
const executeProcedure = (name, params = []) => {
    const placeholders = params.map(() => '?').join(', ');
    const query = `CALL ${name}(${placeholders})`;
    return executeQuery(query, params);
};

/**
 * Run a callback inside a MySQL transaction on a single connection.
 * The callback receives a `runner` with the same executeQuery/executeProcedure
 * shape, but bound to the transactional connection. Commits on success,
 * rolls back and rethrows on error, and always releases the connection.
 *
 * @param {(runner: { executeQuery: Function, executeProcedure: Function }) => Promise<any>} callback
 */
const withTransaction = (callback) => new Promise((resolve, reject) => {
    pool.getConnection((connErr, connection) => {
        if (connErr) return reject(connErr);

        connection.beginTransaction((txErr) => {
            if (txErr) {
                connection.release();
                return reject(txErr);
            }

            const runner = {
                executeQuery: (query, params = []) => new Promise((res, rej) => {
                    connection.query(query, params, (err, results) => {
                        if (err) return rej(err);
                        res(results);
                    });
                }),
                executeProcedure: (name, params = []) => {
                    const placeholders = params.map(() => '?').join(', ');
                    return runner.executeQuery(`CALL ${name}(${placeholders})`, params);
                }
            };

            callback(runner)
                .then((result) => {
                    connection.commit((commitErr) => {
                        connection.release();
                        if (commitErr) return reject(commitErr);
                        resolve(result);
                    });
                })
                .catch((error) => {
                    connection.rollback(() => {
                        connection.release();
                        reject(error);
                    });
                });
        });
    });
});

module.exports = {
    executeQuery,
    executeProcedure,
    withTransaction
};
