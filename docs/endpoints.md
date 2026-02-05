# Endpoints

## Cities

Main endpoint name:

* /api/cities

Endpoints:

| Endpoint | Method | Auth | CRUD | Description |
| - | - | - | - | - |
| /cities | GET | No | Read | Read all cities |
| /cities/:id | GET | No | Read | Read one city |
| /cities | POST | No | Create | Create new city |
| /cities/:id | PUT | No | Update | Update a city |
| /cities/:id | DELETE | No | Delete | Delete a city |

### Get all cities

* GET /api/cities

### Get one city

* GET /api/cities/25

### New city

* POST /api/cities

Body data example:

```json
{
    "name": "Pécs",
    "status": "város",
    "population": 27000,
    "location": "hegyvidék, dombvidék"
}
```

### Update city

* PUT /api/cities/25

Body data example:

```json
{
    "name": "Pécs",
    "status": "város",
    "population": 27000,
    "location": "hegyvidék, dombvidék"
}
```

### Delete city

* DELETE /api/cities/25

## attractions

Main endpoint name:

* /api/attrictions

Endpoints:

| Endpoint | Method | Auth | CRUD | Description |
| - | - | - | - | - |
| /attrictions | GET | No | Read | Read all attrictions |
| /attrictions/:id | GET | No | Read | Read one attriction |
| /attrictions | POST | No | Create | Create new attriction |
| /attrictions/:id | PUT | No | Update | Update a attriction |
| /attrictions/:id | DELETE | No | Delete | Delete a attriction |

### Get all attractions

* GET /api/attractions

### Get one attraction

* GET /api/attractions/25

### New attraction

* POST /api/attractions

Body data example:

```json
{
    "attdescription": "Pécs",
    "cityId": "város"
}
```

### Update attraction

* PUT /api/attractions/25

Body data example:

```json
{
    "attdescription": "Pécs",
    "cityId": "város"
}
```

### Delete ciattractionty

* DELETE /api/attractions/25
