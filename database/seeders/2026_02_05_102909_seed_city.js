import db from '../../app/models/modrels.js';

async function up({ context: QueryInterface }) {
  if (db.City) {
    await db.City.bulkCreate([
      { "id": 1, "name": "Budapest", "status": "főváros", "population": 1686000, "location": "folyóparti (Duna)" },
      { "id": 2, "name": "Debrecen", "status": "megyeszékhely", "population": 201000, "location": "alföldi" },
      { "id": 3, "name": "Eger", "status": "megyeszékhely", "population": 52000, "location": "hegyvidéki (Bükk)" },
      { "id": 4, "name": "Szentendre", "status": "város", "population": 28000, "location": "folyóparti (Dunakanyar)" },
      { "id": 5, "name": "Hévíz", "status": "város", "population": 4500, "location": "tóparti (Hévízi-tó)" },
      { "id": 6, "name": "Hollókő", "status": "község", "population": 330, "location": "dombvidéki (Cserhát)" },
      { "id": 7, "name": "Tihany", "status": "község", "population": 1400, "location": "tóparti (Balaton)" },
      { "id": 8, "name": "Aggtelek", "status": "község", "population": 550, "location": "hegyvidéki (Karszt)" },
      { "id": 9, "name": "Iborfia", "status": "törpefalu", "population": 7, "location": "dombvidéki (Zala)" }

    ]);
  } else {
    await QueryInterface.bulkInsert('cities', [

    ]);
  }

}

async function down({ context: QueryInterface }) {
  await QueryInterface.bulkDelete('cities');
}

export { up, down }
