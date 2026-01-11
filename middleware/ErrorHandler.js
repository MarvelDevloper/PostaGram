class ApiError extends Error {
    constructor(message, statusCode) {
        super(message)
        this.statusCode = statusCode
        this.name = 'ApiError'
    }
}

const handler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next)
}

const globalErrorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500
    const message = err.message || 'internal server error'
    if (err instanceof ApiError) {
        return res.status(statusCode).json({
            status: 'error',
            msg: message
        })
    } else {
        return res.status(500).json({
            status: 'error',
            msg: 'internal server error'
        })
    }
}



module.exports={ApiError,handler,globalErrorHandler}