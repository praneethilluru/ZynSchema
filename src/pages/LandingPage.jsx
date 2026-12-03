import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import SimpleCanvas from "../components/SimpleCanvas";
import Navbar from "../components/Navbar";
import { diagram } from "../data/heroDiagram";
import mysqlLogo from "../assets/mysql.png";
import postgresLogo from "../assets/postgres.png";
import sqliteLogo from "../assets/sqlite.png";
import mariadbLogo from "../assets/mariadb.png";
import mssqlLogo from "../assets/sql-server.png";
import FadeIn from "../animations/FadeIn";
import { socials } from "../data/socials";
import Logo from "../components/Logo";

const DIALECTS = [
  { key: "postgres", label: "PostgreSQL", logo: postgresLogo, height: "h-7" },
  { key: "mysql", label: "MySQL", logo: mysqlLogo, height: "h-9" },
  { key: "sqlite", label: "SQLite", logo: sqliteLogo, height: "h-8" },
  { key: "mariadb", label: "MariaDB", logo: mariadbLogo, height: "h-8" },
  { key: "mssql", label: "SQL Server", logo: mssqlLogo, height: "h-8" },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Model",
    accent: "border-t-[#4F46E5]",
    description:
      "Drag tables onto an infinite canvas, define typed columns, composite keys, and wire foreign-key connectors visually.",
    tags: "tables · composite keys · areas · views",
  },
  {
    num: "02",
    title: "Audit",
    accent: "border-t-[#8B5CF6]",
    description:
      "Run real-time strict-mode validation with live Schema Health Score, primary key checks, and FK index coverage diagnostics.",
    tags: "health score · issue detection · index audit",
  },
  {
    num: "03",
    title: "Export",
    accent: "border-t-[#06B6D4]",
    description:
      "Generate clean DDL scripts for 5 SQL engines—or export Prisma schemas, TypeScript interfaces, DBML, JSON, PNG, and SVG.",
    tags: "sql ddl · prisma · typescript · dbml · svg",
  },
];

const BENTO_FEATURES = [
  {
    title: "Visual Table & Foreign-Key Canvas",
    dot: "#4F46E5",
    tag: "INTERACTIVE ERD",
    span: "col-span-7 md:col-span-12",
    description:
      "Drag-and-drop tables, column types, primary/foreign keys, cardinality controls (1:1, 1:N, N:1), subject areas, and SQL views with auto-routed connectors.",
    preview: (dark) => (
      <div
        className={`mt-4 rounded-lg border px-3 py-2 text-xs zyn-mono flex flex-wrap items-center gap-2 ${
          dark
            ? "bg-slate-950 border-slate-800 text-slate-300"
            : "bg-zinc-50 border-zinc-200 text-zinc-700"
        }`}
      >
        <span className="px-2 py-0.5 rounded bg-indigo-500/12 text-[#4F46E5] dark:text-indigo-300 font-semibold">
          PK id BIGINT
        </span>
        <span className="text-zinc-400">-&gt;</span>
        <span className="px-2 py-0.5 rounded bg-cyan-500/12 text-cyan-600 dark:text-cyan-300 font-semibold">
          FK user_id BIGINT
        </span>
        <span className="ml-auto text-[11px] text-zinc-400">
          ON DELETE CASCADE
        </span>
      </div>
    ),
  },
  {
    title: "Instant DDL, Prisma & TypeScript Export",
    dot: "#06B6D4",
    tag: "MULTI-DIALECT + ORM",
    span: "col-span-5 md:col-span-12",
    description:
      "Export clean CREATE TABLE DDL across 5 SQL engines, Prisma schema models, or TypeScript interfaces—or paste existing SQL / DBML to reverse-engineer.",
    preview: () => (
      <pre className="mt-4 rounded-lg border border-zinc-800 bg-zinc-950 text-cyan-300 p-3 text-[11px] leading-relaxed zyn-mono overflow-x-auto">{`model Orders {
  id      BigInt @id @default(autoincrement())
  user_id BigInt
  user    Users  @relation(fields: [user_id], references: [id])
}`}</pre>
    ),
  },
  {
    title: "Schema Health Score & Index Auditing",
    dot: "#10B981",
    tag: "STRICT MODE",
    span: "col-span-5 md:col-span-12",
    description:
      "Live 0–100% Schema Health Score evaluates primary key coverage, foreign-key index coverage, circular references, and mismatched defaults.",
    preview: (dark) => (
      <div className="mt-4 space-y-2">
        <div className="flex justify-between text-[11px] zyn-mono">
          <span className={dark ? "text-slate-300" : "text-zinc-700"}>
            Schema Health
          </span>
          <span className="text-emerald-500 font-semibold">98/100</span>
        </div>
        <div className="h-1.5 rounded-full bg-zinc-200 dark:bg-slate-800 overflow-hidden">
          <div className="h-full w-[98%] rounded-full bg-linear-to-r from-[#4F46E5] to-[#06B6D4]" />
        </div>
      </div>
    ),
  },
  {
    title: "Local-First IndexedDB Auto-Save & One-Click Export",
    dot: "#8B5CF6",
    tag: "ZERO LOGIN",
    span: "col-span-7 md:col-span-12",
    description:
      "Work privately with zero accounts. Diagrams auto-save in IndexedDB with full undo/redo history, version snapshots, and instant multi-format exports.",
    preview: (dark) => (
      <div className="mt-4 flex flex-wrap gap-2 text-[11px] zyn-mono">
        {[
          "SQL DDL",
          "Prisma",
          "TypeScript",
          "DBML",
          "JSON",
          "PNG",
          "SVG",
          "Mermaid",
        ].map((fmt) => (
          <span
            key={fmt}
            className={`px-2.5 py-0.5 rounded border ${
              dark
                ? "bg-slate-950 border-slate-800 text-slate-300"
                : "bg-zinc-50 border-zinc-200 text-zinc-700"
            }`}
          >
            {fmt}
          </span>
        ))}
      </div>
    ),
  },
];

const SHOWCASE_SQL_DIALECTS = {
  postgres: `-- Generated by ZynSchema (PostgreSQL)
CREATE TYPE "order_status" AS ENUM ('pending', 'paid', 'shipped');

CREATE TABLE "users" (
  "id" BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  "full_name" VARCHAR(120) NOT NULL,
  "email" VARCHAR(160) UNIQUE NOT NULL,
  "role" VARCHAR(32) NOT NULL DEFAULT 'customer'
);

CREATE TABLE "orders" (
  "id" BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  "user_id" BIGINT NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "status" "order_status" NOT NULL DEFAULT 'pending',
  "total_amount" DECIMAL(10, 2) NOT NULL,
  "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX "idx_orders_user_status" ON "orders" ("user_id", "status");`,
  mysql: `-- Generated by ZynSchema (MySQL 8+)
CREATE TABLE IF NOT EXISTS \`users\` (
  \`id\` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  \`full_name\` VARCHAR(120) NOT NULL,
  \`email\` VARCHAR(160) NOT NULL UNIQUE,
  \`role\` VARCHAR(32) NOT NULL DEFAULT 'customer'
);

CREATE TABLE IF NOT EXISTS \`orders\` (
  \`id\` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  \`user_id\` BIGINT NOT NULL,
  \`status\` ENUM('pending', 'paid', 'shipped') NOT NULL DEFAULT 'pending',
  \`total_amount\` DECIMAL(10, 2) NOT NULL,
  \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT \`fk_orders_user_id\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE
);

CREATE INDEX \`idx_orders_user_status\` ON \`orders\` (\`user_id\`, \`status\`);`,
  sqlite: `-- Generated by ZynSchema (SQLite)
CREATE TABLE "users" (
  "id" INTEGER PRIMARY KEY AUTOINCREMENT,
  "full_name" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "role" TEXT NOT NULL DEFAULT 'customer'
);

CREATE TABLE "orders" (
  "id" INTEGER PRIMARY KEY AUTOINCREMENT,
  "user_id" INTEGER NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'pending',
  "total_amount" REAL NOT NULL,
  "created_at" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE
);

CREATE INDEX "idx_orders_user_status" ON "orders" ("user_id", "status");`,
};

const SHOWCASE_PRISMA = `// Generated by ZynSchema (schema.prisma)
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Users {
  id        BigInt   @id @default(autoincrement())
  full_name String
  email     String   @unique
  role      String   @default("customer")
  orders    Orders[]
  @@map("users")
}

model Orders {
  id           BigInt   @id @default(autoincrement())
  user_id      BigInt
  status       String   @default("pending")
  total_amount Decimal
  created_at   DateTime @default(now())
  user         Users    @relation(fields: [user_id], references: [id])
  @@index([user_id, status])
  @@map("orders")
}`;

const SHOWCASE_DBML = `// ZynSchema DBML Representation
Table users {
  id bigint [pk, increment]
  full_name varchar(120) [not null]
  email varchar(160) [unique, not null]
  role varchar(32) [not null]
}

Table orders {
  id bigint [pk, increment]
  user_id bigint [not null, ref: > users.id]
  status enum [not null]
  total_amount decimal [not null]
  created_at timestamp [not null]
}

Table order_items {
  id bigint [pk, increment]
  order_id bigint [not null, ref: > orders.id]
  product_id bigint [not null, ref: > products.id]
  quantity int [not null]
}`;

function BlueprintConnector({ dark }) {
  return (
    <div className="max-w-[1160px] mx-auto px-6 sm:px-4 h-12 flex items-center justify-center pointer-events-none">
      <div className="relative flex items-center justify-center h-12">
        <div
          className={`h-12 border-l border-dashed ${
            dark ? "border-cyan-500/35" : "border-indigo-400/50"
          }`}
        />
        <span
          className={`absolute top-0 h-2 w-2 rounded-full border ${
            dark ? "bg-slate-950 border-cyan-400" : "bg-white border-[#4F46E5]"
          }`}
        />
        <span className="zyn-connector-signal absolute top-0 h-2 w-2 rounded-full bg-[#06B6D4] shadow-[0_0_8px_#06B6D4]" />
        <span
          className={`absolute bottom-0 h-2 w-2 rounded-full border ${
            dark ? "bg-slate-950 border-cyan-400" : "bg-white border-[#06B6D4]"
          }`}
        />
      </div>
    </div>
  );
}

export default function LandingPage() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light",
  );
  const [showcaseTab, setShowcaseTab] = useState("diagram");
  const [sqlDialect, setSqlDialect] = useState("postgres");
  const [copiedCode, setCopiedCode] = useState(false);
  const dark = theme === "dark";

  useEffect(() => {
    document.body.setAttribute("theme-mode", theme);
    localStorage.setItem("theme", theme);
    document.title =
      "ZynSchema — Visual Database Schema Designer & SQL Generator";
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const activeSnippet =
    showcaseTab === "sql"
      ? SHOWCASE_SQL_DIALECTS[sqlDialect]
      : showcaseTab === "prisma"
        ? SHOWCASE_PRISMA
        : SHOWCASE_DBML;

  const copySnippet = () => {
    navigator.clipboard.writeText(activeSnippet).then(() => {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1500);
    });
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        dark ? "bg-slate-950 text-slate-100" : "bg-white text-zinc-900"
      }`}
    >
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* Centered Hero with Dot-Matrix Grid */}
      <section className="relative zyn-hero-dots pt-14 pb-12 px-6 sm:px-4">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn duration={0.55} y={16}>
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs zyn-mono mb-7 shadow-2xs ${
                dark
                  ? "bg-slate-900/90 border-slate-700 text-slate-300"
                  : "bg-white border-zinc-200 text-zinc-600"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
              100% client-side &middot; zero login &middot; multi-dialect sql
            </div>

            <h1
              className={`zyn-display text-5xl xl:text-[58px] sm:text-3xl font-bold leading-[1.06] ${
                dark ? "text-white" : "text-zinc-900"
              }`}
            >
              Build relational schemas visually.
              <br />
              <span className="zyn-animated-gradient-text">
                Export clean SQL in seconds.
              </span>
            </h1>

            <p
              className={`mt-5 text-lg sm:text-base max-w-2xl mx-auto font-medium ${
                dark ? "text-slate-400" : "text-zinc-600"
              }`}
            >
              Instant entity-relationship modeling, live schema health auditing,
              and multi-dialect DDL + Prisma + TypeScript generation right in
              your browser.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/editor"
                className="group zyn-animated-gradient-bg inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Launch Schema Studio
                <i className="bi bi-arrow-right transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/templates"
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border transition-all duration-200 hover:-translate-y-0.5 ${
                  dark
                    ? "bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800"
                    : "bg-zinc-100/90 border-zinc-200 text-zinc-800 hover:bg-zinc-200/70"
                }`}
              >
                Explore Sample Templates
              </Link>
            </div>

            <div
              className={`mt-8 flex flex-wrap items-center justify-center gap-8 sm:gap-4 text-xs zyn-mono uppercase tracking-widest ${
                dark ? "text-slate-400" : "text-zinc-400"
              }`}
            >
              <span>
                <strong className={dark ? "text-slate-100" : "text-zinc-900"}>
                  5
                </strong>{" "}
                SQL Dialects
              </span>
              <span>
                <strong className={dark ? "text-slate-100" : "text-zinc-900"}>
                  8
                </strong>{" "}
                Starter Templates
              </span>
              <span>
                <strong className={dark ? "text-slate-100" : "text-zinc-900"}>
                  100%
                </strong>{" "}
                Local-First
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section 1: Interactive Showcase Rail Card with Smooth Animated Switcher */}
      <FadeIn duration={0.6} delay={0.08} y={20}>
        <section className="max-w-[1160px] mx-auto px-6 sm:px-4">
          <div
            className={`rounded-2xl border p-6 sm:p-3 shadow-xs transition-colors duration-300 ${
              dark
                ? "bg-slate-900/60 border-slate-800"
                : "bg-white border-zinc-200"
            }`}
          >
            {/* Floating Gliding Pill Mode Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
              <div
                className={`inline-flex items-center gap-1 p-1 rounded-full border shadow-xs ${
                  dark
                    ? "bg-slate-950 border-slate-800"
                    : "bg-white border-zinc-200"
                }`}
              >
                {[
                  { id: "diagram", label: "Diagram", icon: "bi-diagram-3" },
                  { id: "sql", label: "SQL", icon: "bi-filetype-sql" },
                  { id: "prisma", label: "Prisma", icon: "bi-box" },
                  { id: "dbml", label: "DBML", icon: "bi-braces" },
                  { id: "audit", label: "Audit", icon: "bi-shield-check" },
                ].map((tab) => {
                  const active = showcaseTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setShowcaseTab(tab.id)}
                      className={`relative inline-flex items-center gap-1.5 px-4 sm:px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "text-white"
                          : dark
                            ? "text-slate-400 hover:text-slate-200"
                            : "text-zinc-600 hover:text-zinc-900"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="showcaseTabPill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-[#4F46E5] shadow-xs"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <i className={`bi ${tab.icon}`} />
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Showcase Content with AnimatePresence Smooth Crossfade */}
            <div
              className={`rounded-xl border overflow-hidden ${
                dark
                  ? "bg-slate-950 border-slate-800"
                  : "bg-white border-zinc-200"
              }`}
            >
              <AnimatePresence mode="wait">
                {showcaseTab === "diagram" && (
                  <motion.div
                    key="diagram"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-[460px] md:h-[360px] sm:h-[260px]"
                  >
                    <SimpleCanvas diagram={diagram} dark={dark} />
                  </motion.div>
                )}

                {(showcaseTab === "sql" ||
                  showcaseTab === "prisma" ||
                  showcaseTab === "dbml") && (
                  <motion.div
                    key={`${showcaseTab}-${sqlDialect}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-zinc-950 h-[460px] md:h-[360px] flex flex-col"
                  >
                    <div className="px-4 py-2.5 border-b border-zinc-800 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        {showcaseTab === "sql" ? (
                          ["postgres", "mysql", "sqlite"].map((d) => (
                            <button
                              key={d}
                              type="button"
                              onClick={() => setSqlDialect(d)}
                              className={`px-2.5 py-1 rounded text-[11px] zyn-mono font-medium transition-colors cursor-pointer ${
                                sqlDialect === d
                                  ? "bg-[#4F46E5] text-white"
                                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800"
                              }`}
                            >
                              {d === "postgres"
                                ? "PostgreSQL"
                                : d === "mysql"
                                  ? "MySQL"
                                  : "SQLite"}
                            </button>
                          ))
                        ) : (
                          <span className="text-xs zyn-mono text-zinc-400">
                            {showcaseTab === "prisma"
                              ? "schema.prisma"
                              : "ecommerce.dbml"}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={copySnippet}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] zyn-mono text-zinc-300 bg-zinc-900 border border-zinc-800 hover:border-cyan-500/50 transition-colors cursor-pointer"
                      >
                        <i
                          className={`bi ${copiedCode ? "bi-check2 text-emerald-400" : "bi-clipboard"}`}
                        />
                        {copiedCode ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <pre
                      className={`p-6 overflow-auto flex-1 text-xs leading-relaxed zyn-mono ${
                        showcaseTab === "sql"
                          ? "text-cyan-300"
                          : showcaseTab === "prisma"
                            ? "text-emerald-300"
                            : "text-indigo-300"
                      }`}
                    >
                      {activeSnippet}
                    </pre>
                  </motion.div>
                )}

                {showcaseTab === "audit" && (
                  <motion.div
                    key="audit"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className={`p-8 sm:p-4 h-[460px] md:h-auto flex flex-col justify-center max-w-2xl mx-auto space-y-3 ${
                      dark ? "text-slate-200" : "text-zinc-800"
                    }`}
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-slate-800">
                      <div>
                        <span className="text-sm font-bold block">
                          Schema Health Score &amp; Strict Audit
                        </span>
                        <span className="text-xs text-zinc-500">
                          Automatic PK, FK index &amp; cycle checks
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs zyn-mono bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold">
                        100 / 100 &bull; 0 issues
                      </span>
                    </div>
                    {[
                      "All 4 tables declare explicit primary keys (100% PK coverage)",
                      "3 foreign-key relationships verified with matching column types",
                      "Zero circular dependency chains detected",
                      "Ready for PostgreSQL, MySQL, SQLite, MariaDB, SQL Server & Prisma",
                    ].map((msg) => (
                      <div
                        key={msg}
                        className={`flex items-center gap-3 p-3 rounded-lg border text-sm ${
                          dark
                            ? "bg-slate-900 border-slate-800"
                            : "bg-zinc-50 border-zinc-200"
                        }`}
                      >
                        <i className="bi bi-check-circle-fill text-emerald-500 shrink-0" />
                        <span>{msg}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </FadeIn>

      <BlueprintConnector dark={dark} />

      {/* Section 2: How It Works + Connected 5-Dialect Strip */}
      <FadeIn duration={0.6} y={20}>
        <section id="dialects" className="max-w-[1160px] mx-auto px-6 sm:px-4">
          <div
            className={`rounded-2xl border p-10 md:p-6 sm:p-4 ${
              dark
                ? "bg-slate-900/50 border-slate-800"
                : "bg-white border-zinc-200"
            }`}
          >
            <div className="flex items-center gap-2 text-xs zyn-mono uppercase tracking-widest text-[#4F46E5] dark:text-cyan-400">
              <span className="h-2 w-2 rounded-full bg-[#4F46E5] dark:bg-cyan-400" />
              HOW IT WORKS
            </div>
            <h2 className="zyn-display mt-3 text-4xl sm:text-2xl font-bold leading-[1.1]">
              From schema sketch
              <br />
              <span className="zyn-animated-gradient-text">
                to production DDL
              </span>
            </h2>

            {/* 3 Colored-Top Process Cards */}
            <div className="grid grid-cols-3 md:grid-cols-1 gap-4 mt-8">
              {WORKFLOW_STEPS.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -3 }}
                  className={`rounded-xl border border-t-[3px] ${step.accent} p-6 flex flex-col justify-between transition-shadow duration-200 hover:shadow-md ${
                    dark
                      ? "bg-slate-950/70 border-slate-800"
                      : "bg-white border-zinc-200"
                  }`}
                >
                  <div>
                    <div className="text-xs zyn-mono text-zinc-400">
                      {step.num}
                    </div>
                    <h3 className="zyn-display mt-2 text-lg font-bold">
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        dark ? "text-slate-400" : "text-zinc-600"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                  <div className="mt-5 text-xs zyn-mono text-[#4F46E5] dark:text-cyan-400">
                    {step.tags}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Connected 5-Dialect Horizontal Strip */}
            <div
              className={`mt-6 rounded-xl border grid grid-cols-5 md:grid-cols-2 sm:grid-cols-1 divide-x md:divide-x-0 md:divide-y ${
                dark
                  ? "bg-slate-950/60 border-slate-800 divide-slate-800"
                  : "bg-zinc-50/40 border-zinc-200 divide-zinc-200"
              }`}
            >
              {DIALECTS.map((d) => (
                <div
                  key={d.key}
                  className="p-5 flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center gap-1.5 text-[11px] zyn-mono text-zinc-400 group-hover:text-[#4F46E5] dark:group-hover:text-cyan-400 transition-colors">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-400/60 group-hover:bg-[#06B6D4] transition-colors" />
                    {d.label}
                  </div>
                  <div className="flex items-center justify-center py-1">
                    <img
                      src={d.logo}
                      alt={d.label}
                      className={`${d.height} object-contain opacity-75 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      <BlueprintConnector dark={dark} />

      {/* Section 3: Feature Bento Grid */}
      <FadeIn duration={0.6} y={20}>
        <section id="features" className="max-w-[1160px] mx-auto px-6 sm:px-4">
          <div
            className={`rounded-2xl border p-10 md:p-6 sm:p-4 ${
              dark
                ? "bg-slate-900/50 border-slate-800"
                : "bg-white border-zinc-200"
            }`}
          >
            <div className="flex items-end justify-between gap-4 md:flex-col md:items-start">
              <div>
                <div className="flex items-center gap-2 text-xs zyn-mono uppercase tracking-widest text-[#4F46E5] dark:text-cyan-400">
                  <span className="h-2 w-2 rounded-full bg-[#4F46E5] dark:bg-cyan-400" />
                  CAPABILITIES
                </div>
                <h2 className="zyn-display mt-3 text-4xl sm:text-2xl font-bold leading-[1.1]">
                  Built for visual modeling.
                  <br />
                  <span className="zyn-animated-gradient-text">
                    Ready for production SQL.
                  </span>
                </h2>
              </div>
              <Link
                to="/templates"
                className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 hover:-translate-y-0.5 ${
                  dark
                    ? "bg-slate-950 border-slate-700 text-slate-200 hover:bg-slate-800"
                    : "bg-zinc-100 border-zinc-200 text-zinc-800 hover:bg-zinc-200"
                }`}
              >
                Inspect starter templates &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-12 gap-4 mt-8">
              {BENTO_FEATURES.map((f, idx) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -3 }}
                  className={`${f.span} rounded-xl border p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-md ${
                    dark
                      ? "bg-slate-950/70 border-slate-800 hover:border-indigo-500/50"
                      : "bg-white border-zinc-200 hover:border-indigo-300"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: f.dot }}
                        />
                        <h3 className="zyn-display text-base font-bold">
                          {f.title}
                        </h3>
                      </div>
                      <span
                        className={`text-[10px] zyn-mono font-semibold px-2 py-0.5 rounded border shrink-0 ${
                          dark
                            ? "bg-slate-900 border-slate-700 text-cyan-300"
                            : "bg-indigo-50 border-indigo-200/70 text-[#4F46E5]"
                        }`}
                      >
                        {f.tag}
                      </span>
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        dark ? "text-slate-400" : "text-zinc-600"
                      }`}
                    >
                      {f.description}
                    </p>
                  </div>
                  {f.preview(dark)}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      <BlueprintConnector dark={dark} />

      {/* Section 4: About ZynSchema */}
      <FadeIn duration={0.6} y={20}>
        <section id="about" className="max-w-[1160px] mx-auto px-6 sm:px-4">
          <div
            className={`rounded-2xl border p-10 md:p-6 sm:p-4 ${
              dark
                ? "bg-slate-900/50 border-slate-800"
                : "bg-white border-zinc-200"
            }`}
          >
            <div className="grid grid-cols-12 md:grid-cols-1 gap-8 items-center">
              <div className="col-span-7 md:col-span-1">
                <div className="flex items-center gap-2 text-xs zyn-mono uppercase tracking-widest text-[#4F46E5] dark:text-cyan-400">
                  <span className="h-2 w-2 rounded-full bg-[#4F46E5] dark:bg-cyan-400" />
                  ABOUT ZYNSCHEMA
                </div>
                <h2 className="zyn-display mt-3 text-4xl sm:text-2xl font-bold leading-[1.12]">
                  Open-source schema design,
                  <br />
                  <span className="zyn-animated-gradient-text">
                    built for speed and privacy.
                  </span>
                </h2>
                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    dark ? "text-slate-400" : "text-zinc-600"
                  }`}
                >
                  <strong>ZynSchema</strong> is a client-side entity-relationship
                  diagramming studio and multi-dialect SQL DDL generator
                  developed by <strong>Praneeth Reddy Illuru</strong>. It gives
                  engineers, students, and database architects an instant visual
                  workspace to model tables, foreign keys, views, and indexes
                  without accounts, cloud lock-in, or credential exposure.
                </p>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    dark ? "text-slate-400" : "text-zinc-600"
                  }`}
                >
                  Every diagram persists locally in IndexedDB with full
                  undo/redo history, real-time schema health auditing, and
                  one-click codegen for PostgreSQL, MySQL, SQLite, MariaDB, SQL
                  Server, Prisma, TypeScript, and DBML.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs zyn-mono ${
                      dark
                        ? "bg-slate-950 border-slate-800 text-slate-300"
                        : "bg-zinc-50 border-zinc-200 text-zinc-700"
                    }`}
                  >
                    <i className="bi bi-person-badge text-[#4F46E5] dark:text-cyan-400" />
                    Author: Praneeth Reddy Illuru
                  </span>
                  <a
                    href={socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs zyn-mono transition-colors ${
                      dark
                        ? "bg-slate-950 border-slate-800 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300"
                        : "bg-zinc-50 border-zinc-200 text-zinc-700 hover:border-indigo-300 hover:text-[#4F46E5]"
                    }`}
                  >
                    <i className="bi bi-github" />
                    praneethilluru/ZynSchema
                  </a>
                </div>
              </div>

              <div className="col-span-5 md:col-span-1">
                <div
                  className={`rounded-xl border overflow-hidden ${
                    dark
                      ? "bg-slate-950 border-slate-800"
                      : "bg-zinc-50/70 border-zinc-200"
                  }`}
                >
                  <div
                    className={`px-4 py-2.5 border-b flex items-center justify-between text-[11px] zyn-mono ${
                      dark
                        ? "border-slate-800 bg-slate-900 text-slate-400"
                        : "border-zinc-200 bg-white text-zinc-500"
                    }`}
                  >
                    <span>zynschema.spec.json</span>
                    <span className="text-emerald-500 font-semibold">
                      local-first
                    </span>
                  </div>
                  <div className="p-4 space-y-2.5 text-xs zyn-mono">
                    {[
                      ["Runtime", "100% Browser-Native (React + Vite)"],
                      ["Storage", "IndexedDB (Dexie) + Undo/Redo"],
                      ["SQL Engines", "PostgreSQL, MySQL, SQLite, MariaDB, MSSQL"],
                      ["Codegen", "SQL DDL, Prisma, TypeScript, DBML"],
                      ["Diagnostics", "Schema Health Score & Strict Audit"],
                      ["Maintainer", "Praneeth Reddy Illuru"],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className={`flex items-start justify-between gap-4 pb-2 border-b last:border-b-0 last:pb-0 ${
                          dark ? "border-slate-800/80" : "border-zinc-200/70"
                        }`}
                      >
                        <span className="text-zinc-400 shrink-0">{k}</span>
                        <span
                          className={`text-right font-medium ${
                            dark ? "text-slate-200" : "text-zinc-800"
                          }`}
                        >
                          {v}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      <BlueprintConnector dark={dark} />

      {/* Section 5: Bottom CTA Rail Box */}
      <FadeIn duration={0.6} y={20}>
        <section className="max-w-[1160px] mx-auto px-6 sm:px-4">
          <div
            className={`rounded-2xl border py-14 px-8 text-center ${
              dark
                ? "bg-slate-900/50 border-slate-800"
                : "bg-white border-zinc-200"
            }`}
          >
            <div className="inline-flex items-center gap-2 text-xs zyn-mono uppercase tracking-widest text-[#4F46E5] dark:text-cyan-400">
              <span className="h-2 w-2 rounded-full bg-[#4F46E5] dark:bg-cyan-400" />
              START DESIGNING
            </div>
            <h2 className="zyn-display mt-3 text-5xl sm:text-3xl font-bold">
              See your schema{" "}
              <span className="zyn-animated-gradient-text">today</span>
            </h2>
            <p
              className={`mt-3 text-base max-w-md mx-auto ${
                dark ? "text-slate-400" : "text-zinc-600"
              }`}
            >
              No account needed. Import your SQL or start from a template in the
              schema studio.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/editor"
                className="group zyn-animated-gradient-bg inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 transition-all duration-200"
              >
                Launch Schema Studio
                <i className="bi bi-arrow-right transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/templates"
                className={`px-6 py-3 rounded-xl text-sm font-semibold border transition-all duration-200 hover:-translate-y-0.5 ${
                  dark
                    ? "bg-slate-950 border-slate-700 text-slate-200 hover:bg-slate-800"
                    : "bg-zinc-100 border-zinc-200 text-zinc-800 hover:bg-zinc-200"
                }`}
              >
                Explore Sample Templates
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Clean Footer */}
      <footer
        className={`mt-14 border-t ${
          dark
            ? "border-slate-800 bg-slate-950 text-slate-400"
            : "border-zinc-200 bg-white text-zinc-600"
        }`}
      >
        <div className="max-w-[1160px] mx-auto px-6 sm:px-4 py-8 flex items-center justify-between gap-4 sm:flex-col sm:text-center">
          <Logo iconSize={26} textClassName="text-base" dark={dark} />
          <div className="text-sm">
            ZynSchema &copy; 2026 &bull; Built by{" "}
            <strong className={dark ? "text-slate-200" : "text-zinc-900"}>
              Praneeth Reddy Illuru
            </strong>
          </div>
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className={`text-xs zyn-mono inline-flex items-center gap-1.5 transition-colors ${
              dark ? "hover:text-cyan-400" : "hover:text-[#4F46E5]"
            }`}
          >
            <i className="bi bi-github text-sm" />
            github.com/praneethilluru/ZynSchema
          </a>
        </div>
      </footer>
    </div>
  );
}
