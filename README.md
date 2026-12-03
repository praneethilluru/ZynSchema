<div align="center">
  <img width="64" alt="ZynSchema logo" src="./public/logo.svg" />
  <h1>ZynSchema</h1>
  <p><strong>Client-side visual database ER diagramming and multi-dialect SQL DDL studio</strong></p>
  <p>
    <a href="https://github.com/praneethilluru/ZynSchema"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License" /></a>
    <a href="https://github.com/praneethilluru/ZynSchema"><img src="https://img.shields.io/badge/100%25-Client--Side-brightgreen.svg" alt="100% Client-Side" /></a>
    <a href="https://github.com/praneethilluru/ZynSchema"><img src="https://img.shields.io/badge/Storage-IndexedDB-orange.svg" alt="Storage" /></a>
  </p>
</div>

---

## Overview

**ZynSchema** is an open-source, 100% browser-native entity-relationship diagram (ERD) studio and SQL DDL generator developed by **Praneeth Reddy Illuru**. Designed for software engineers, database architects, and students, ZynSchema lets you visually design relational schemas, configure constraints and indexes, audit schema health, and export production-ready scripts—with zero accounts, cloud lock-in, or backend setup required.

---

## Key Features

- **Interactive Visual Canvas:** Drag-and-drop tables, configure column data types, define primary/foreign keys, composite constraints, indexes, subject areas, database views, and sticky notes.
- **Multi-Dialect SQL & ORM Codegen:** Export clean, production-ready DDL for **PostgreSQL**, **MySQL**, **SQLite**, **MariaDB**, and **Microsoft SQL Server**, alongside **Prisma (`schema.prisma`)**, **TypeScript interfaces**, **DBML**, **JSON**, **Mermaid**, **Markdown Docs**, **PNG**, **SVG**, and **PDF**.
- **Reverse SQL & DBML Import:** Paste existing `CREATE TABLE` DDL or DBML scripts to automatically parse and reconstruct an interactive visual ER diagram.
- **Schema Health Score & Auditing:** Real-time strict-mode validation featuring primary-key coverage checks, foreign-key index coverage analysis, and circular-dependency detection.
- **Local-First Persistence & Starter Templates:** Auto-saves locally in the browser using **IndexedDB** with full undo/redo history, and includes ready-to-explore starter schemas such as **Indian Railways Reservation & Route System** and **Hospital & Diagnostic Lab Management System**.

---

## Supported Export Formats

| Category | Supported Formats |
| :--- | :--- |
| **SQL Dialects** | PostgreSQL, MySQL, SQLite, MariaDB, Microsoft SQL Server |
| **ORMs & Code** | Prisma (`schema.prisma`), TypeScript Interfaces |
| **Schema & Data** | DBML, JSON, Mermaid, Markdown Documentation |
| **Visual & Print** | PNG, SVG, PDF |

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (or `pnpm` / `yarn`)

### Local Development

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/praneethilluru/ZynSchema.git](https://github.com/praneethilluru/ZynSchema.git)
   cd ZynSchema
