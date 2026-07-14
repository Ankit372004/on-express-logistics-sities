import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'db.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Helper to read db.json
const readDatabase = () => {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading db.json:", err);
    return {
      shipments: [],
      notifications: [],
      customers: [],
      fleet: [],
      drivers: [],
      trips: [],
      fleet_alerts: [],
      maintenance_schedule: []
    };
  }
};

// Helper to write db.json
const writeDatabase = (data) => {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error("Error writing db.json:", err);
  }
};

// Generic helper to create CRUD endpoints for a collection
const createRoutesForCollection = (collectionName) => {
  // GET all
  app.get(`/${collectionName}`, (req, res) => {
    const db = readDatabase();
    res.json(db[collectionName] || []);
  });

  // GET by ID
  app.get(`/${collectionName}/:id`, (req, res) => {
    const db = readDatabase();
    const list = db[collectionName] || [];
    const item = list.find(x => x.id === req.params.id);
    if (item) {
      res.json(item);
    } else {
      res.status(404).json({ error: "Item not found" });
    }
  });

  // POST new
  app.post(`/${collectionName}`, (req, res) => {
    const db = readDatabase();
    if (!db[collectionName]) {
      db[collectionName] = [];
    }
    const newItem = req.body;
    
    // Generate simple ID if missing
    if (!newItem.id) {
      newItem.id = Math.random().toString(36).substring(2, 11);
    }
    
    db[collectionName].push(newItem);
    writeDatabase(db);
    res.status(201).json(newItem);
  });

  // PUT update
  app.put(`/${collectionName}/:id`, (req, res) => {
    const db = readDatabase();
    const list = db[collectionName] || [];
    const idx = list.findIndex(x => x.id === req.params.id);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...req.body };
      db[collectionName] = list;
      writeDatabase(db);
      res.json(list[idx]);
    } else {
      res.status(404).json({ error: "Item not found" });
    }
  });

  // DELETE
  app.delete(`/${collectionName}/:id`, (req, res) => {
    const db = readDatabase();
    const list = db[collectionName] || [];
    const idx = list.findIndex(x => x.id === req.params.id);
    if (idx !== -1) {
      const deletedItem = list.splice(idx, 1)[0];
      db[collectionName] = list;
      writeDatabase(db);
      res.json(deletedItem);
    } else {
      res.status(404).json({ error: "Item not found" });
    }
  });
};

// Create endpoints for all database collections
createRoutesForCollection('shipments');
createRoutesForCollection('notifications');
createRoutesForCollection('customers');
createRoutesForCollection('fleet');
createRoutesForCollection('drivers');
createRoutesForCollection('trips');
createRoutesForCollection('fleet_alerts');
createRoutesForCollection('maintenance_schedule');
createRoutesForCollection('reports');
createRoutesForCollection('masters');
createRoutesForCollection('managers');
createRoutesForCollection('consignments');
createRoutesForCollection('vouchers');
createRoutesForCollection('master_offices');
createRoutesForCollection('master_parties');
createRoutesForCollection('master_items');
createRoutesForCollection('master_stations');
createRoutesForCollection('master_units');
createRoutesForCollection('master_vehicles');
createRoutesForCollection('master_users');
createRoutesForCollection('master_rates');
createRoutesForCollection('master_franchises');

// Root endpoint to check status and view endpoints
app.get('/', (req, res) => {
  res.json({
    status: "online",
    message: "ON EXPRESS Backend API is running successfully!",
    endpoints: [
      "/shipments",
      "/notifications",
      "/customers",
      "/fleet",
      "/drivers",
      "/trips",
      "/fleet_alerts",
      "/maintenance_schedule",
      "/reports"
    ]
  });
});

// Start the custom backend
app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 custom express backend online at http://localhost:${PORT}`);
  console.log(`📦 synced with database file: ${dbPath}`);
  console.log(`======================================================\n`);
});
