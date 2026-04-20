# Multi Environment Angular Demo

This Angular demo application shows how to use multiple environments with Angular CLI configurations.

## Environments included
- Development (default)
- Test
- UAT
- Production

## What the app displays
- Environment name
- API URL
- Production flag
- Debug tools flag
- Build timestamp label

## Install
```bash
npm install
```

## Run
### Development
```bash
npm start
```

### Test
```bash
npm run start:test
```

### UAT
```bash
npm run start:uat
```

### Production
```bash
npm run start:prod
```

## Build
```bash
npm run build:test
npm run build:uat
npm run build:prod
```

## Files to review
- `angular.json`
- `src/environments/environment.ts`
- `src/environments/environment.test.ts`
- `src/environments/environment.uat.ts`
- `src/environments/environment.prod.ts`
- `src/app/app.ts`
- `src/app/app.html`

## Submission reminder
Do not include `node_modules` in the zip file.
Place screenshots in a separate Word document, not inside the project zip.


## Note
If npm install fails, make sure you are using the package versions included here. The Vitest version is aligned with Angular build peer requirements.
