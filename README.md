<div align="center">
  <img width="64" alt="ZynSchema logo" src="./public/logo.svg" />
  <h1>ZynSchema</h1>
  <p><strong>Client-side visual database ER diagramming and multi-dialect SQL DDL studio</strong></p>
</div>

ZynSchema is an open-source, browser-based entity-relationship diagram (ERD) designer and SQL DDL generator built by **Praneeth Reddy Illuru**. Design relational schemas visually, inspect foreign-key relationships, audit schema issues, and export production-ready SQL scripts in seconds—with zero accounts or backend setup required.

## Highlights

- **Interactive Visual Canvas:** Drag-and-drop tables, column types, primary/foreign keys, composite keys, indexes, subject areas, views, and notes.
- **Multi-Dialect SQL Export & Reverse Import:** Generate clean DDL and reverse-engineer schemas for **PostgreSQL**, **MySQL**, **SQLite**, **MariaDB**, and **Microsoft SQL Server** (plus DBML, JSON, Mermaid, PNG, and SVG).
- **Schema Auditing & Version History:** Built-in strict-mode issue detection, undo/redo history, migration diffing, and local-first IndexedDB persistence.
- **Starter Templates:** Includes production-inspired templates including Indian Railways Reservation & Route System and Hospital & Diagnostic Lab Management System.

## Getting Started

### Local Development

```bash
git clone https://github.com/praneethilluru/ZynSchema
cd ZynSchema
npm install
npm run dev
```

### Production Build

```bash
npm install
npm run build
```

Deploy the generated `dist/` directory to any static host such as Cloudflare Pages or Vercel.

## Author

Built by **Praneeth Reddy Illuru** • [github.com/praneethilluru/ZynSchema](https://github.com/praneethilluru/ZynSchema)
