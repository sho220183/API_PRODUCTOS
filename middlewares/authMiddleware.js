import jwt from 'jsonwebtoken';

export const verificarToken = (req, res, next) => {
    try {
        // Obtener el encabezado Authorization
        const authHeader = req.headers.authorization;

        // Verificar si existe el token
        if (!authHeader) {
            return res.status(401).json({
                mensaje: 'Acceso denegado. No se proporcionó un token.'
            });
        }

        // Obtener el token Bearer
        const token = authHeader.split(' ')[1];

        if (!token || authHeader.split(' ')[0] !== 'Bearer') {
            return res.status(401).json({
                mensaje: 'Formato de token inválido.'
            });
        }

        // Verificar el token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Guardar los datos del usuario en la solicitud
        req.usuario = decoded;

        // Continuar con el siguiente middleware o controlador
        next();

    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token inválido o expirado.'
        });
    }
};