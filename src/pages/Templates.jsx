import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Tabs, TabPane, Banner, Steps, Input } from "@douyinfe/semi-ui";
import { IconDeleteStroked, IconSearch } from "@douyinfe/semi-icons";
import { db } from "../data/db";
import { useLiveQuery } from "dexie-react-hooks";
import Thumbnail from "../components/Thumbnail";
import Logo from "../components/Logo";
import template_screenshot from "../assets/template_screenshot.png";

export default function Templates() {
  const [search, setSearch] = useState("");
  const defaultTemplates = useLiveQuery(() =>
    db.templates.where({ custom: 0 }).toArray(),
  );

  const customTemplates = useLiveQuery(() =>
    db.templates.where({ custom: 1 }).toArray(),
  );

  const filteredDefault = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q || !defaultTemplates) return defaultTemplates;
    return defaultTemplates.filter(
      (t) =>
        t.title?.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q) ||
        t.tables?.some((tbl) => tbl.name?.toLowerCase().includes(q)),
    );
  }, [defaultTemplates, search]);

  const deleteTemplate = async (id) => {
    await db.templates.delete(id);
  };

  const forkTemplate = (id) => {
    window.open("/editor/templates/" + id, "_blank");
  };

  useEffect(() => {
    document.title = "Templates | ZynSchema";
  }, []);

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <div className="flex-1">
        <div className="sm:py-3 py-5 px-12 xl:px-20 sm:px-6 flex justify-between items-center select-none">
          <div className="flex items-center justify-start">
            <Link to="/">
              <Logo iconSize={34} textClassName="text-xl" />
            </Link>
            <div className="ms-4 sm:text-sm xl:text-xl text-xl font-semibold text-zinc-700 zyn-display">
              Templates
            </div>
          </div>
          <Link
            to="/editor"
            className="px-4 py-2 rounded-full bg-[#4F46E5] hover:bg-indigo-700 text-white text-sm font-semibold transition-all duration-200 shadow-xs"
          >
            Open Editor
          </Link>
        </div>
        <hr className="border-zinc-200" />
        <div className="xl:px-20 sm:px-6 px-12 py-8 max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-4 md:flex-col md:items-start mb-6">
            <div className="max-w-xl">
              <div className="text-2xl sm:text-lg font-bold mb-1.5 text-zinc-900 zyn-display">
                Database schema templates
              </div>
              <div className="text-sm text-zinc-600">
                Production-inspired entity relationship diagrams ready to open,
                customize, and export to SQL, Prisma, or TypeScript.
              </div>
            </div>
            <div className="w-72 md:w-full">
              <Input
                prefix={<IconSearch />}
                placeholder="Search templates or table names..."
                value={search}
                onChange={setSearch}
                showClear
              />
            </div>
          </div>
          <Tabs>
            <TabPane
              tab={<span className="mx-2">Default templates</span>}
              itemKey="1"
            >
              <div className="grid xl:grid-cols-3 grid-cols-2 sm:grid-cols-1 gap-8 my-6">
                {filteredDefault?.map((t, i) => (
                  <div
                    key={t.id}
                    className="bg-white hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-md transition-all duration-300 border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between"
                  >
                    <div className="h-48 border-b border-zinc-200">
                      <Thumbnail
                        diagram={t}
                        i={"1" + i}
                        zoom={0.3}
                        theme="light"
                      />
                    </div>
                    <div className="px-4 py-3.5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <div className="text-base font-bold text-zinc-800 zyn-display">
                            {t.title}
                          </div>
                          <button
                            className="shrink-0 border border-zinc-200 rounded-md px-2.5 py-1 bg-zinc-50 hover:bg-[#4F46E5] hover:text-white hover:border-[#4F46E5] transition-all duration-200 cursor-pointer"
                            title="Open template in editor"
                            onClick={() => forkTemplate(t.templateId)}
                          >
                            <i className="fa-solid fa-code-fork text-xs"></i>
                          </button>
                        </div>
                        <div className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                          {t.description}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-zinc-100 text-[11px] zyn-mono text-zinc-500">
                        <span>{t.tables?.length || 0} tables</span>
                        <span>&middot;</span>
                        <span>{t.relationships?.length || 0} relations</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabPane>
            <TabPane
              tab={<span className="mx-2">Your templates</span>}
              itemKey="2"
            >
              {customTemplates?.length > 0 ? (
                <div className="grid xl:grid-cols-3 grid-cols-2 sm:grid-cols-1 gap-8 my-6">
                  {customTemplates?.map((c, i) => (
                    <div
                      key={c.id}
                      className="bg-white hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-md transition-all duration-300 border border-zinc-200 rounded-xl overflow-hidden"
                    >
                      <div className="h-48 border-b border-zinc-200">
                        <Thumbnail diagram={c} i={"2" + i} zoom={0.3} />
                      </div>
                      <div className="px-4 py-3 w-full">
                        <div className="flex justify-between">
                          <div className="text-lg font-bold text-zinc-700">
                            {c.title}
                          </div>
                          <div>
                            <button
                              className="me-1 border rounded-sm px-2 py-1 bg-white hover:bg-gray-200 transition-all duration-300"
                              onClick={() => forkTemplate(c.templateId)}
                            >
                              <i className="fa-solid fa-code-fork"></i>
                            </button>
                          </div>
                        </div>
                        <div className="flex justify-around mt-2">
                          <button
                            className="w-full text-center flex justify-center items-center border rounded-sm px-2 py-1 bg-white hover:bg-gray-200 transition-all duration-300 text-red-500"
                            onClick={() => deleteTemplate(c.id)}
                          >
                            <IconDeleteStroked />
                            <div className="ms-1.5 font-semibold">Delete</div>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-5">
                  <Banner
                    fullMode={false}
                    type="info"
                    bordered
                    icon={null}
                    closeIcon={null}
                    description={<div>You have no custom templates saved.</div>}
                  />
                  <div className="grid grid-cols-5 sm:grid-cols-1 gap-4 place-content-center my-4">
                    <img
                      src={template_screenshot}
                      className="border col-span-3 sm:cols-span-1 rounded-sm"
                    />
                    <div className="col-span-2 sm:cols-span-1">
                      <div className="text-xl font-bold my-4">
                        How to save a template
                      </div>
                      <Steps direction="vertical" style={{ margin: "12px" }}>
                        <Steps.Step
                          title="Build a diagram"
                          description="Build the template in the editor"
                        />
                        <Steps.Step
                          title="Save as template"
                          description="Editor > File > Save as template"
                        />
                        <Steps.Step
                          title="Load a template"
                          description="Fork a template to build on"
                        />
                      </Steps>
                    </div>
                  </div>
                </div>
              )}
            </TabPane>
          </Tabs>
        </div>
      </div>
      <hr className="border-zinc-200 my-1" />
      <div className="text-center text-sm py-3 text-zinc-600">
        ZynSchema &copy; 2026 &bull; Built by{" "}
        <strong>Praneeth Reddy Illuru</strong>
      </div>
    </div>
  );
}
