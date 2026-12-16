# Bengaluru Park Inventory

A small JavaScript program that manages public park records for Bengaluru. It displays parks, searches, filters, calculates statistics and checks that each park's coordinates are valid.

## How to run

1. Install Node.js.
2. Open a terminal in this folder.
3. Run `node index.js`.

To save the output to a file: `node index.js > output.txt`

## The data

The parks are stored in an **array of objects**. Each park has `parkId`, `name`, `zone`, `coordinates` as `[longitude, latitude]`, `dailyVisitors` and `hasPlayground`.

Two records are wrong on purpose, to test the validation:
- P004= as reversed coordinates (latitude first).
- P006= has a missing latitude (`null`).

## How each part works

1. Display: a `for...of` loop goes through every park and prints its ID, name and zone. `parks.length` gives the total.
2. Search: `findParkById(id)` uses `find()` to return the first park with that ID, or a "not found" message.
3. Filter: `filter()` returns a new list of matching parks: by zone, with a playground, or with more than 700 visitors. The original list is not changed.
4. Statistics: `reduce()` adds up the visitors and builds a count of parks per zone. The playground count reuses the playground filter.
5. Coordinate validation: `validateCoordinates()` checks, in order, that the coordinates are a pair, that both are real numbers (`Number.isFinite`), and that they fall inside India's approximate box (longitude 68–98, latitude 6–38). If they only fit when swapped, they are reported as reversed.
6. Incorrect records: `findInvalidParks()` reuses `filter()` and `validateCoordinates()` to list the bad records with a warning.

## Results

- Total daily visitors: 4850
- Parks with a playground: 4
- Parks per zone: East 2, South 2, West 2
- Invalid records found: P004 (reversed) and P006 (missing latitude)

## What I learned

- An array holds many items; an object holds the details of one item.
- `find()` gives one match, `filter()` gives all matches, `reduce()` builds one result.
- Writing small reusable functions made Parts 4 and 6 easy, because they reuse earlier parts.
- Coordinates must be `[longitude, latitude]`; swapping them puts a point in the wrong place.