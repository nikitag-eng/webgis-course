// ---------- Sample data ----------
// Bengaluru parks (coordinates are approximate)
// coordinates are [longitude, latitude], the GeoJSON order
const parks = [
  { parkId: "P001", name: "Cubbon Park",      zone: "East",  coordinates: [77.5946, 12.9763], dailyVisitors: 1200, hasPlayground: true },
  { parkId: "P002", name: "Lalbagh",          zone: "South", coordinates: [77.5850, 12.9507], dailyVisitors: 1500, hasPlayground: false },
  { parkId: "P003", name: "JP Park",          zone: "West",  coordinates: [77.5480, 13.0230], dailyVisitors: 650,  hasPlayground: true },
  { parkId: "P004", name: "Sankey Tank Park", zone: "West",  coordinates: [13.0090, 77.5740], dailyVisitors: 800,  hasPlayground: true },  // reversed on purpose
  { parkId: "P005", name: "Freedom Park",     zone: "East",  coordinates: [77.5800, 12.9770], dailyVisitors: 400,  hasPlayground: false },
  { parkId: "P006", name: "Bugle Rock Park",  zone: "South", coordinates: [77.5700, null],    dailyVisitors: 300,  hasPlayground: true }   // missing latitude on purpose
];

// ---------- 1. Display park details ----------
console.log("=== 1. All parks ===");
console.log("Total number of parks:", parks.length);

for (const park of parks) {
  console.log(park.parkId, "-", park.name, "- Zone:", park.zone);
}
// ---------- 2. Search by parkId ----------
function findParkById(id) {
  const park = parks.find((p) => p.parkId === id);

  if (park) {
    return park;
  }
  return "Park with ID " + id + " not found.";
}

console.log("\n=== 2. Search ===");
console.log(findParkById("P002"));
console.log(findParkById("P999"));
// ---------- 3. Filter ----------
// A helper that prints a title, then the name of each park in a list
function printParkNames(title, list) {
  console.log(title);
  for (const park of list) {
    console.log("  -", park.name);
  }
}

function getParksByZone(zone) {
  return parks.filter((p) => p.zone === zone);
}

function getParksWithPlayground() {
  return parks.filter((p) => p.hasPlayground === true);
}

function getBusyParks(minVisitors) {
  return parks.filter((p) => p.dailyVisitors > minVisitors);
}

console.log("\n=== 3. Filter ===");
printParkNames("Parks in the East zone:", getParksByZone("East"));
printParkNames("Parks with a playground:", getParksWithPlayground());
printParkNames("Parks with more than 700 visitors:", getBusyParks(700));
// ---------- 4. Statistics ----------
function getTotalVisitors() {
  return parks.reduce((total, p) => total + p.dailyVisitors, 0);
}

function countPlaygroundParks() {
  return getParksWithPlayground().length;
}

function countParksByZone() {
  return parks.reduce((counts, p) => {
    counts[p.zone] = (counts[p.zone] || 0) + 1;
    return counts;
  }, {});
}

console.log("\n=== 4. Statistics ===");
console.log("Total daily visitors:", getTotalVisitors());
console.log("Parks with a playground:", countPlaygroundParks());
console.log("Parks in each zone:", countParksByZone());
// ---------- 5. Coordinate validation ----------
// India's approximate boundaries
const INDIA = { minLon: 68, maxLon: 98, minLat: 6, maxLat: 38 };

function isInIndia(lon, lat) {
  return lon >= INDIA.minLon && lon <= INDIA.maxLon &&
         lat >= INDIA.minLat && lat <= INDIA.maxLat;
}

function validateCoordinates(coordinates) {
  // Check 1: is it a pair of two values?
  if (!Array.isArray(coordinates) || coordinates.length !== 2) {
    return { valid: false, problem: "Coordinates are missing or not a pair" };
  }

  const [lon, lat] = coordinates;

  // Check 2: are both real numbers?
  if (!Number.isFinite(lon) || !Number.isFinite(lat)) {
    return { valid: false, problem: "Longitude or latitude is missing or not a number" };
  }

  // Check 3: inside India the right way round?
  if (isInIndia(lon, lat)) {
    return { valid: true, problem: "" };
  }

  // Check 4: inside India if we swap them?
  if (isInIndia(lat, lon)) {
    return { valid: false, problem: "Coordinates look reversed (latitude entered first)" };
  }

  // Check 5: wrong either way
  return { valid: false, problem: "Coordinates are outside India" };
}

console.log("\n=== 5. Coordinate validation ===");
for (const park of parks) {
  const result = validateCoordinates(park.coordinates);
  console.log(park.parkId, park.name, "->", result.valid ? "OK" : result.problem);
}

// Extra tests with made-up values
console.log("Test [2.35, 48.85] (Paris):", validateCoordinates([2.35, 48.85]).problem);
console.log("Test \"abc\":", validateCoordinates("abc").problem);
// ---------- 6. Incorrect records ----------
function findInvalidParks() {
  return parks.filter((p) => !validateCoordinates(p.coordinates).valid);
}

console.log("\n=== 6. Incorrect records ===");
const invalidParks = findInvalidParks();

if (invalidParks.length === 0) {
  console.log("All park records have valid coordinates.");
} else {
  console.log("WARNING:", invalidParks.length, "park record(s) have invalid coordinates:");
  for (const park of invalidParks) {
    const problem = validateCoordinates(park.coordinates).problem;
    console.log("  [!]", park.parkId, "-", park.name, ":", problem);
  }
}

console.log("Original dataset still has", parks.length, "parks.");