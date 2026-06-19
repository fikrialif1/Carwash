import pool from '../config/db.js';

export const getAllServices = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [services] = await connection.execute('SELECT * FROM services');
    connection.release();

    res.json(services);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

export const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [services] = await connection.execute('SELECT * FROM services WHERE id = ?', [id]);
    connection.release();

    if (services.length === 0) {
      return res.status(404).json({ message: 'Layanan tidak ditemukan' });
    }

    res.json(services[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

export const createService = async (req, res) => {
  try {
    const { name, description, price } = req.body;

    if (!name || !description || !price) {
      return res.status(400).json({ message: 'Data tidak lengkap' });
    }

    const connection = await pool.getConnection();
    await connection.execute('INSERT INTO services (name, description, price) VALUES (?, ?, ?)', [
      name,
      description,
      price,
    ]);
    connection.release();

    res.status(201).json({ message: 'Layanan berhasil dibuat' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price } = req.body;

    const connection = await pool.getConnection();

    // Check if service exists
    const [services] = await connection.execute('SELECT * FROM services WHERE id = ?', [id]);

    if (services.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Layanan tidak ditemukan' });
    }

    await connection.execute(
      'UPDATE services SET name = ?, description = ?, price = ? WHERE id = ?',
      [
        name || services[0].name,
        description || services[0].description,
        price || services[0].price,
        id,
      ]
    );

    connection.release();

    res.json({ message: 'Layanan berhasil diperbarui' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    // Check if service exists
    const [services] = await connection.execute('SELECT * FROM services WHERE id = ?', [id]);

    if (services.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Layanan tidak ditemukan' });
    }

    await connection.execute('DELETE FROM services WHERE id = ?', [id]);
    connection.release();

    res.json({ message: 'Layanan berhasil dihapus' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};
