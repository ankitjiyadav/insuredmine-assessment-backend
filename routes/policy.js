
const express = require('express');
const router = express.Router();
const Policy = require('../models/Policy');
const User = require('../models/User');

router.get('/search', async (req, res) => {
  const { username, email } = req.query;
  try {
    let user = null;
    if (email) user = await User.findOne({ email });
    else if (username) user = await User.findOne({ firstName: username });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const policies = await Policy.find({ user_id: user._id })
      .populate('policy_category')
      .populate('company_collection_id')
      .populate('agent_id')
      .populate('account_id');

    res.json({ user, policies });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/aggregate-by-user', async (req, res) => {
  try {
    const agg = await Policy.aggregate([
      { $group: { _id: '$user_id', totalPolicies: { $sum: 1 }, policies: { $push: '$$ROOT' } } },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      { $project: { user: { firstName: '$user.firstName', email: '$user.email' }, totalPolicies: 1, policies: 1 } }
    ]);
    res.json(agg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
