import db from '../../app/models/modrels.js';

async function up({ context: QueryInterface }) {
  if (db.Attraction) {
    await db.Attraction.bulkCreate([
      { "id": 1, "description": "Országház", "cityId": 1 },
      { "id": 2, "description": "Református Nagytemplom", "cityId": 2 },
      { "id": 3, "description": "Egri vár", "cityId": 3 }
    ]);
  } else {
    await QueryInterface.bulkInsert('attractions', [

    ]);
  }

}

async function down({ context: QueryInterface }) {
  await QueryInterface.bulkDelete('attractions');
}

export { up, down }
