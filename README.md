<div align="center">
  <img width="64" alt="ZynSchema logo" src="./public/logo.svg" />
  <h1>ZynSchema</h1>
  <p><strong>Client-side visual database ER diagramming and multi-dialect SQL DDL studio</strong></p>
</div>

## About

**ZynSchema** is an open-source, 100% browser-native entity-relationship diagram (ERD) studio and SQL DDL generator developed by **Praneeth Reddy Illuru**. Designed for software engineers, database architects, and students, ZynSchema lets you visually model relational tables, primary/foreign keys, composite constraints, views, and indexes—and export clean production scripts—with zero accounts or backend setup.

## Highlights

- **Interactive Visual Canvas:** Drag-and-drop tables, column types, primary/foreign keys, composite keys, indexes, subject areas, views, and notes.
- **Multi-Dialect SQL & ORM Codegen:** Export clean DDL for **PostgreSQL**, **MySQL**, **SQLite**, **MariaDB**, and **Microsoft SQL Server**, plus **Prisma (`schema.prisma`)**, **TypeScript interfaces**, **DBML**, **JSON**, **Mermaid**, **Markdown Docs**, **PNG**, **SVG**, and **PDF**.
- **Reverse SQL & DBML Import:** Paste existing `CREATE TABLE` DDL or DBML scripts to reconstruct a visual ER diagram automatically.
- **Schema Health Score & Auditing:** Real-time strict-mode validation with primary-key coverage, FK index coverage, and circular-dependency detection.
- **Local-First Persistence & Starter Templates:** Auto-saves in IndexedDB with undo/redo history and includes starter schemas such as **Indian Railways Reservation & Route System** and **Hospital & Diagnostic Lab Management System**.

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

Deploy the generated `dist/` directory to any static host such as **Vercel** or **Cloudflare Pages**.

## Author

Built by **Praneeth Reddy Illuru** • [github.com/praneethilluru/ZynSchema](https://github.com/praneethilluru/ZynSchema)
