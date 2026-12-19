import mongoose from 'mongoose';
import { Producto } from '../models/productoModel.js';

// Listar todos los productos
export const listarProductos = async (req, res) => {
    try {
        const productos = await Producto.find();

        res.status(200).json(productos);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los productos',
            error: error.message
        });
    }
};

// GET: Obtener un producto por su ID
export const obtenerProducto = async (req, res) => {
    try {
        const { id } = req.params;

        // Validar el formato del ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                mensaje: 'El ID del producto no es válido'
            });
        }

        // Buscar el producto por su ID
        const producto = await Producto.findById(id);

        // Verificar si existe
        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json(producto);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener el producto',
            error: error.message
        });
    }
};

// POST: Registrar un nuevo producto
export const crearProducto = async (req, res) => {
    try {
        const { nombre, precio, descripcion } = req.body;

        // Validar campos obligatorios
        if (!nombre || !nombre.trim() || precio === undefined || precio === null) {
            return res.status(400).json({
                mensaje: 'El nombre y el precio son obligatorios'
            });
        }

        // Validar que el precio sea un número válido
        if (typeof precio !== 'number' || !Number.isFinite(precio) || precio < 0) {
            return res.status(400).json({
                mensaje: 'El precio debe ser un número válido mayor o igual a cero'
            });
        }

        // Crear el producto en MongoDB
        const nuevoProducto = await Producto.create({
            nombre: nombre.trim(),
            precio,
            descripcion
        });

        // Devolver el producto registrado
        res.status(201).json({
            mensaje: 'Producto registrado correctamente',
            producto: nuevoProducto
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar el producto',
            error: error.message
        });
    }
};

// PUT: Actualizar un producto por su ID
export const actualizarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, precio, descripcion } = req.body;

        // Validar el formato del ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                mensaje: 'El ID del producto no es válido'
            });
        }

        // Validar campos obligatorios
        if (!nombre || !nombre.trim() || precio === undefined || precio === null) {
            return res.status(400).json({
                mensaje: 'El nombre y el precio son obligatorios'
            });
        }

        // Validar el precio
        if (typeof precio !== 'number' || !Number.isFinite(precio) || precio < 1) {
            return res.status(400).json({
                mensaje: 'El precio debe ser un número válido mayor o igual a uno'
            });
        }

        // Actualizar el producto
        const productoActualizado = await Producto.findByIdAndUpdate(
            id,
            {
                nombre: nombre.trim(),
                precio,
                descripcion: descripcion ?? ''
            },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        // Verificar si existe el producto
        if (!productoActualizado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Producto actualizado correctamente',
            producto: productoActualizado
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el producto',
            error: error.message
        });
    }
};

// DELETE: Eliminar un producto por su ID
export const eliminarProducto = async (req, res) => {
    try {
        const { id } = req.params;

        // Validar el formato del ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                mensaje: 'El ID del producto no es válido'
            });
        }

        // Buscar y eliminar el producto
        const productoEliminado = await Producto.findByIdAndDelete(id);

        // Verificar si existe el producto
        if (!productoEliminado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        // Devolver respuesta
        res.status(200).json({
            mensaje: 'Producto eliminado correctamente',
            producto: productoEliminado
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar el producto',
            error: error.message
        });
    }
};

 // PATCH: Actualizar parcialmente un producto
export const actualizarParcialProducto = async (req, res) => {
    try {
        const { id } = req.params;

        // Validar el ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                mensaje: 'El ID del producto no es válido'
            });
        }

        // Obtener únicamente los campos permitidos
        const camposPermitidos = ['nombre', 'precio', 'descripcion'];

        const camposRecibidos = Object.keys(req.body);

        // Verificar que se haya enviado al menos un campo
        if (camposRecibidos.length === 0) {
            return res.status(400).json({
                mensaje: 'Debe enviar al menos un campo para actualizar'
            });
        }

        // Rechazar campos que no pertenecen al modelo
        const camposNoPermitidos = camposRecibidos.filter(
            campo => !camposPermitidos.includes(campo)
        );

        if (camposNoPermitidos.length > 0) {
            return res.status(400).json({
                mensaje: 'Se enviaron campos no permitidos',
                campos: camposNoPermitidos
            });
        }

        const datosActualizar = {};

        // Validar nombre si fue enviado
        if (req.body.nombre !== undefined) {
            if (
                typeof req.body.nombre !== 'string' ||
                !req.body.nombre.trim()
            ) {
                return res.status(400).json({
                    mensaje: 'El nombre debe ser un texto no vacío'
                });
            }

            datosActualizar.nombre = req.body.nombre.trim();
        }

        // Validar precio si fue enviado
        if (req.body.precio !== undefined) {
            if (
                typeof req.body.precio !== 'number' ||
                !Number.isFinite(req.body.precio) ||
                req.body.precio < 0
            ) {
                return res.status(400).json({
                    mensaje: 'El precio debe ser un número válido mayor o igual a cero'
                });
            }

            datosActualizar.precio = req.body.precio;
        }

        // Validar descripción si fue enviada
        if (req.body.descripcion !== undefined) {
            if (typeof req.body.descripcion !== 'string') {
                return res.status(400).json({
                    mensaje: 'La descripción debe ser un texto'
                });
            }

            datosActualizar.descripcion = req.body.descripcion;
        }

        // Actualizar solamente los campos recibidos
        const productoActualizado = await Producto.findByIdAndUpdate(
            id,
            { $set: datosActualizar },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        // Verificar si existe el producto
        if (!productoActualizado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Producto actualizado parcialmente',
            producto: productoActualizado
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el producto',
            error: error.message
        });
    }
};