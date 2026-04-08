const { google } = require("googleapis");
const path = require("path");

// Authenticate using a Service Account JSON key
const auth = new google.auth.GoogleAuth({
  keyFile: path.join(__dirname, "../service-account.json"), 
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

async function saveToTallySheet({ fullName, email, eventName, seatNumber, price }) {
  try {
    const client = await auth.getClient();
    const sheets = google.sheets({ version: "v4", auth: client });
    
    const spreadsheetId = process.env.GOOGLE_SHEET_ID; 

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Sheet1!A:E", // Columns: Name, Email, Event, Seat, Price
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[
          fullName, 
          email, 
          eventName, 
          seatNumber, 
          `₹${price}`
        ]],
      },
    });
    console.log("Data synced to Tally Sheet.");
  } catch (error) {
    console.error("Google Sheets Sync Error:", error);
  }
}

module.exports = { saveToTallySheet };