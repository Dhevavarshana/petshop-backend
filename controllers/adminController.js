const User = require('../models/User');
const Order = require('../models/Order');
const Pet = require('../models/Pet');
const Product = require('../models/Product');
const AdoptionRequest = require('../models/AdoptionRequest');
const Appointment = require('../models/Appointment');

const getDashboard = async (req, res) => {
  const [users, orders, pets, products, adoptions, appointments] = await Promise.all([
    User.countDocuments(),
    Order.countDocuments(),
    Pet.countDocuments(),
    Product.countDocuments(),
    AdoptionRequest.countDocuments(),
    Appointment.countDocuments(),
  ]);
  const revenue = await Order.aggregate([
    { $match: { status: { $ne: 'Cancelled' } } },
    { $group: { _id: null, total: { $sum: '$totalPrice' } } }
  ]);
  const recentOrders = await Order.find().populate('user', 'name').sort({ createdAt: -1 }).limit(5);
  res.json({ users, orders, pets, products, adoptions, appointments, revenue: revenue[0]?.total || 0, recentOrders });
};

const getUsers = async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
};

const toggleBlockUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.isBlocked = !user.isBlocked;
  await user.save();
  res.json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'}` });
};

const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User deleted' });
};

module.exports = { getDashboard, getUsers, toggleBlockUser, deleteUser };
