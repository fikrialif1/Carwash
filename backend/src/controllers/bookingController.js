import pool from '../config/db.js';

export const getAllBookings = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [bookings] = await connection.execute(
      'SELECT * FROM bookings ORDER BY booking_date DESC'
    );
    connection.release();

    res.json(bookings);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [bookings] = await connection.execute('SELECT * FROM bookings WHERE id = ?', [id]);
    connection.release();

    if (bookings.length === 0) {
      return res.status(404).json({ message: 'Pemesanan tidak ditemukan' });
    }

    res.json(bookings[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

export const createBooking = async (req, res) => {
  try {
    const { customer_name, phone, vehicle_type, service_id, booking_date, notes } = req.body;

    if (!customer_name || !phone || !vehicle_type || !booking_date) {
      return res.status(400).json({ message: 'Data tidak lengkap' });
    }

    const connection = await pool.getConnection();
    await connection.execute(
      'INSERT INTO bookings (customer_name, phone, vehicle_type, service_id, booking_date, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [customer_name, phone, vehicle_type, service_id || 1, booking_date, 'pending', notes || null]
    );
    connection.release();

    res.status(201).json({ message: 'Pemesanan berhasil dibuat' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

export const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const connection = await pool.getConnection();

    // Check if booking exists
    const [bookings] = await connection.execute('SELECT * FROM bookings WHERE id = ?', [id]);

    if (bookings.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Pemesanan tidak ditemukan' });
    }

    await connection.execute('UPDATE bookings SET status = ?, notes = ? WHERE id = ?', [
      status,
      notes || bookings[0].notes,
      id,
    ]);

    connection.release();

    res.json({ message: 'Pemesanan berhasil diperbarui' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    // Check if booking exists
    const [bookings] = await connection.execute('SELECT * FROM bookings WHERE id = ?', [id]);

    if (bookings.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Pemesanan tidak ditemukan' });
    }

    await connection.execute('DELETE FROM bookings WHERE id = ?', [id]);
    connection.release();

    res.json({ message: 'Pemesanan berhasil dihapus' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};

export const getBookingsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const connection = await pool.getConnection();
    const [bookings] = await connection.execute(
      'SELECT * FROM bookings WHERE user_id = ? ORDER BY booking_date DESC',
      [userId]
    );
    connection.release();

    res.json(bookings);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
};
