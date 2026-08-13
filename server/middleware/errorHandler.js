
function errorHandler(err, req, res, next){
    console.error(err);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "intenal sserver error"
    });
}
module.exports = errorHandler;