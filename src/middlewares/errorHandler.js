const errorHandler = (err, req, res, next) => {
    console.error(err);

    if (err.code === '23505') {
        return res.status(409).json({
            message: 'El email ya existe'
        });
    } 

    res.status(500).json({ 
        message: "Error interno del servidor" 
    });
};

module.exports = errorHandler;
