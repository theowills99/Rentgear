// Tells the page which country the visitor is in, so prices start in the right currency. Nothing is stored.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.status(200).json({ country: req.headers['x-vercel-ip-country'] || '' });
};
