# F1 Cars Showcase

## Current State
New project. Only scaffold files exist (empty Motoko actor and frontend bindings).

## Requested Changes (Diff)

### Add
- Backend: F1 car data model with fields: id, name, team, year, era, engineSpec, topSpeed, horsepower, description, achievements
- Backend: query functions to list all cars, get car by id, filter by era/team
- Frontend: Hero section with dramatic F1 branding
- Frontend: Car grid/list with cards showing car image area, name, team, year
- Frontend: Car detail view/modal with full history, specs, and achievements
- Frontend: Filter/navigation by era (1950s, 1960s, 1970s, 1980s, 1990s, 2000s, 2010s, 2020s)
- Frontend: Team color theming per car card
- Sample data: 12-16 iconic F1 cars across different eras

### Modify
- Nothing (new project)

### Remove
- Nothing

## Implementation Plan
1. Define F1Car type in Motoko with all relevant fields
2. Seed stable storage with 12-16 iconic F1 cars
3. Expose query endpoints: getCars, getCarById, getCarsByEra
4. Build React frontend with hero, era filter, car grid, and detail modal
5. Wire frontend to backend actor queries
