import Database from "better-sqlite3";
import bcrypt from "bcryptjs";

interface User {
  id: number;
  username: string;
  password: string;
  email: string;
  role: string;
}

interface Lead {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  status: string;
  notes: string | null;
  created_at: string;
}

const db = new Database("crm.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    email TEXT NOT NULL,
    role TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    company TEXT,
    status TEXT NOT NULL,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

const roles: string[] = ["admin", "sales", "manager", "support"];
const statuses: string[] = ["new", "contacted", "qualified", "lost"];
const firstNames: string[] = [
  "Emma",
  "Liam",
  "Olivia",
  "Noah",
  "Ava",
  "Ethan",
  "Sophia",
  "Mason",
  "Isabella",
  "William",
  "Mia",
  "James",
  "Charlotte",
  "Benjamin",
  "Amelia",
  "Lucas",
  "Harper",
  "Henry",
  "Evelyn",
  "Alexander",
];
const lastNames: string[] = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Hernandez",
  "Lopez",
  "Gonzalez",
  "Wilson",
  "Anderson",
  "Thomas",
  "Taylor",
  "Moore",
  "Jackson",
  "Martin",
];
const companies: string[] = [
  "TechCorp",
  "DataSoft",
  "CloudNine",
  "InnovateLabs",
  "FutureTech",
  "DigitalWave",
  "CyberSystems",
  "NetPrime",
  "CodeFactory",
  "ByteWorks",
];

const randomElement = <T>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const userCount = db.prepare("SELECT COUNT(*) as count FROM users").get() as {
  count: number;
};
if (userCount.count === 0) {
  console.log("Seeding users...");
  const insertUser = db.prepare(
    "INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)",
  );

  for (let i = 0; i < 100; i++) {
    const username = `user${i + 1}`;
    const password = bcrypt.hashSync(`password${i + 1}`, 10);
    const email = `user${i + 1}@example.com`;
    const role = randomElement(roles);
    insertUser.run(username, password, email, role);
  }
  console.log("Seeded 100 users");
}

const leadCount = db.prepare("SELECT COUNT(*) as count FROM leads").get() as {
  count: number;
};
if (leadCount.count === 0) {
  console.log("Seeding leads...");
  const insertLead = db.prepare(
    "INSERT INTO leads (name, email, phone, company, status, notes) VALUES (?, ?, ?, ?, ?, ?)",
  );

  for (let i = 0; i < 100; i++) {
    const firstName = randomElement(firstNames);
    const lastName = randomElement(lastNames);
    const name = `${firstName} ${lastName}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${randomElement(companies).toLowerCase()}.com`;
    const phone = `${randomInt(100, 999)}-${randomInt(100, 999)}-${randomInt(1000, 9999)}`;
    const company = randomElement(companies);
    const status = randomElement(statuses);
    const notes = `Initial contact made via ${randomElement(["website", "referral", "cold call", "LinkedIn", "trade show"])}`;
    insertLead.run(name, email, phone, company, status, notes);
  }
  console.log("Seeded 100 leads");
}

console.log("Database ready!");
db.close();
