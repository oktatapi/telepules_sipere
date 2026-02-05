# Quick installation

## Get app

```bash
git clone https://github.com/oktatapi/telepules_sipere.git telepules
cd telepules
npm install
```

## Generate conf and key

```bash
node op conf:generate
node op key:generate
```

## Migration and seeding

```bash
node op migrate
node op db:seed
```
