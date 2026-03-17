const db = require("../config/db");

exports.createMessage = (req, res) => {
  const { recipient_email, message, deliver_at } = req.body;

  if (!recipient_email || !message || !deliver_at) {
    return res.status(400).json({ message: "All fields required" });
  }

  const deliveryTime = new Date(deliver_at);
  const now = new Date();

  if (deliveryTime <= now) {
    return res.status(400).json({ message: "Delivery time must be future" });
  }

  db.run(
    `INSERT INTO messages (user_id, recipient_email, message, deliver_at)
     VALUES (?, ?, ?, ?)`,
    [req.userId, recipient_email, message, deliver_at],
    function (err) {
      if (err) {
        return res.status(500).json({ message: "DB Error" });
      }

      res.json({
        message: "Message scheduled successfully",
        id: this.lastID
      });
    }
  );
};

exports.getMessages = (req, res) => {
  db.all(
    `SELECT 
        id,
        recipient_email,
        message,
        deliver_at,
        status,
        created_at,
        delivered_at
     FROM messages
     WHERE user_id = ?
     ORDER BY created_at DESC`,
    [req.userId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ message: "DB Error" });
      }

      res.json(rows);
    }
  );
};