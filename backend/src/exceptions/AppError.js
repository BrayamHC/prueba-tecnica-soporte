class AppError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.name = 'AppError';
        this.statusCode = statusCode;
    }

    static badRequest(message) {
        return new AppError(400, message);
    }

    static notFound(message) {
        return new AppError(404, message);
    }

    static serviceUnavailable(message) {
        return new AppError(503, message);
    }

    static unauthorized(message) {
        return new AppError(401, message);
    }

}

module.exports = AppError;
