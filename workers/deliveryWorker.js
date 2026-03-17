const cron = require("node-cron");
const db = require("../config/db");
const fs = require("fs");

cron.schedule("* * * * *", () => {
    console.log("Running delivery worker...");

    db.all(
        `SELECT * FROM messages 
   WHERE status = 'pending' 
   AND strftime('%s', deliver_at) <= strftime('%s', 'now')`,
        [],
        (err, rows) => {
            if (err) {
                console.log("Worker DB Error", err);
                return;
            }

            rows.forEach((msg) => {

                db.run(
                    `UPDATE messages 
           SET status = 'delivered', 
               delivered_at = CURRENT_TIMESTAMP 
           WHERE id = ?`,
                    [msg.id]
                );

                const log = `[${new Date().toISOString()}] Delivered message ${msg.id} to ${msg.recipient_email}\n`;

                fs.appendFileSync("./logs/delivery.log", log);

                console.log("Delivered message", msg.id);

            });
        }
    );

});