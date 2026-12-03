import { useState, useEffect, useMemo } from "react";
import { Collapse, Badge } from "@douyinfe/semi-ui";
import { arrayIsEqual } from "../../utils/utils";
import { getIssues } from "../../utils/issues";
import {
  useEnums,
  useSettings,
  useDiagram,
  useTypes,
  useViews,
} from "../../hooks";
import { useTranslation } from "react-i18next";

export default function Issues({ dbmlProblems = [] }) {
  const { types } = useTypes();
  const { t } = useTranslation();
  const { settings } = useSettings();
  const { enums } = useEnums();
  const { views } = useViews();
  const { tables, relationships, database } = useDiagram();
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const newIssues = getIssues({
        tables: tables,
        relationships: relationships,
        types: types,
        database: database,
        enums: enums,
        views: views,
      });

      if (!arrayIsEqual(newIssues, issues)) {
        setIssues(newIssues);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [tables, relationships, issues, types, database, enums, views]);

  const healthStats = useMemo(() => {
    const tableCount = tables.length;
    if (tableCount === 0) {
      return { score: 100, pkCoverage: 100, fkIndexed: 100 };
    }
    const tablesWithPk = tables.filter((tbl) =>
      (tbl.fields || []).some((f) => f.primary),
    ).length;
    const pkCoverage = Math.round((tablesWithPk / tableCount) * 100);

    const fkTotal = relationships.length;
    let fkCovered = 0;
    for (const rel of relationships) {
      const startTable = tables.find((tbl) => tbl.id === rel.startTableId);
      const startField = startTable?.fields?.find(
        (f) => f.id === rel.startFieldId,
      );
      if (!startTable || !startField) continue;
      const isIndexed =
        startField.primary ||
        startField.unique ||
        (startTable.indices || []).some(
          (idx) => idx.fields?.[0] === startField.name,
        );
      if (isIndexed) fkCovered++;
    }
    const fkIndexed =
      fkTotal === 0 ? 100 : Math.round((fkCovered / fkTotal) * 100);

    const issuePenalty = Math.min(40, (issues.length + dbmlProblems.length) * 8);
    const rawScore = Math.round(
      pkCoverage * 0.6 + fkIndexed * 0.4 - issuePenalty,
    );
    return {
      score: Math.max(0, Math.min(100, rawScore)),
      pkCoverage,
      fkIndexed,
    };
  }, [tables, relationships, issues.length, dbmlProblems.length]);

  const badgeCount = settings.strictMode
    ? dbmlProblems.length || null
    : issues.length + dbmlProblems.length;

  return (
    <Collapse lazyRender keepDOM={false} style={{ width: "100%" }}>
      <Collapse.Panel
        header={
          <Badge
            type={badgeCount > 0 ? "danger" : "primary"}
            count={badgeCount}
            overflowCount={99}
            className="mt-1"
          >
            <div className="pe-3 select-none flex items-center gap-2">
              <i className="fa-solid fa-triangle-exclamation text-yellow-500" />
              <span>{t("issues")}</span>
              {tables.length > 0 && (
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/15 text-[#4F46E5] dark:text-cyan-400">
                  {healthStats.score}% health
                </span>
              )}
            </div>
          </Badge>
        }
        itemKey="1"
      >
        {tables.length > 0 && (
          <div className="mb-2.5 p-2.5 rounded-lg border border-color card-theme space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Schema Health Score</span>
              <span className="font-mono text-[#4F46E5] dark:text-cyan-400">
                {healthStats.score}/100
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-linear-to-r from-[#4F46E5] to-[#06B6D4] transition-all duration-300"
                style={{ width: `${healthStats.score}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] opacity-75 font-mono pt-0.5">
              <span>PK coverage: {healthStats.pkCoverage}%</span>
              <span>FK indexed: {healthStats.fkIndexed}%</span>
            </div>
          </div>
        )}
        <div className="max-h-[160px] overflow-y-auto">
          {dbmlProblems.map((problem, i) => (
            <div key={`dbml-${i}`} className="py-2 text-red-500">
              {t("dbml_problem", {
                line: problem.startLine,
                column: problem.startColumn,
                message: problem.message,
              })}
            </div>
          ))}
          {settings.strictMode ? (
            <div className="mb-1">{t("strict_mode_is_on_no_issues")}</div>
          ) : issues.length > 0 ? (
            issues.map((e, i) => (
              <div key={i} className="py-2">
                {e}
              </div>
            ))
          ) : (
            !dbmlProblems.length && <div>{t("no_issues")}</div>
          )}
        </div>
      </Collapse.Panel>
    </Collapse>
  );
}
