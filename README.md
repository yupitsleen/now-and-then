# Now & Then

Explore places and the events that happened at them, with before-and-after satellite imagery.

---

## Tech Stack

| Category | Technologies |
|----------|--------------|
| **Frontend** | React 19 + TypeScript 5.9 + Vite 7 + Tailwind CSS v4 |
| **Mapping** | Leaflet + ESRI Wayback |
| **Visualization** | D3.js |
| **Performance** | TanStack Virtual |
| **Testing** | Vitest + Playwright |

---

### Development

```bash
npm run dev          # → http://localhost:5173 (Vite HMR)
npm test             # Run unit tests
npm run e2e          # Run E2E tests (Playwright)
npm run test:all     # Run all tests (unit + E2E)
npm run lint         # ESLint check
npm run build        # Production build
```

See [CLAUDE.md](CLAUDE.md) for detailed setup instructions.

---


## Data Sources

The researched sites and events come from:

1. **UNESCO** - Official heritage damage verification
2. **Forensic Architecture** - Satellite imagery and coordinates
3. **Heritage for Peace** - Ground documentation
4. **Palestinian Museum** - Cultural heritage records
5. **Institute for Palestine Studies** - Historical documentation

**Research Methodology:** Site descriptions are AI syntheses from multiple sources. Research assistance by Claude (Anthropic).

See [research documentation](docs/research/) for detailed source analysis.

--

## Related Projects by others

- [Forensic Architecture](https://forensic-architecture.org/) - Spatial investigations and evidence analysis
- [Syria Heritage Initiative](https://uchicago.edu/shi/) - Syrian cultural heritage documentation
- [Nakba Archive](https://www.nakba-archive.org/) - Palestinian oral history preservation
- [EAMENA](https://eamena.org/) - Endangered Archaeology in the Middle East & North Africa

---

## Acknowledgments

Built on documentation by UNESCO, Forensic Architecture, Heritage for Peace, Palestinian Museum, Institute for Palestine Studies, ICOMOS Palestine, and countless researchers dedicated to preserving cultural heritage.

**Special Thanks:**
- Anthropic's Claude for research assistance and code review
- Open source community for critical tools (React, Leaflet, D3.js, PostgreSQL)
