import { NavLink } from "react-router-dom";
import { useState } from "react";

interface SidebarItem {
  label: string;
  route?: string;
  children?: SidebarItem[];
}

const items: SidebarItem[] = [
  { label: "Inicio", route: "/" },
  { label: "Three.js Demo", route: "/three" },
  { label: "Responsive Layouts", route: "/layouts" },
  { label: "Text-to-Speech", route: "/tts" },
  { label: "Figuras Geometricas", route: "/three_2" },
  {
    label: "Actividades", // 👉 Menú agrupado
    children: [
      { label: "Tablas de Multiplicar", route: "/tablasmul" },
      { label: "Conversor de Unidades", route: "/conversorunid" },
      { label: "Validador de Contraseñas", route: "/validcontrasena" },
      { label: "Contador de Clics con Almacenamiento", route: "/contadorclics" },
      { label: "Lista de Tareas", route: "/listareas" },
    ],
  },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false); // Estado para el desplegable de Actividades

  return (
    <aside className="hidden md:block w-full md:w-[240px] border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="p-3 space-y-1">
        {items.map(({ label, route, children }) =>
          children ? (
            <div key={label}>
              <button
                onClick={() => setOpen(!open)}
                className="w-full text-left flex items-center justify-between rounded-lg px-3 py-2 
                  text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                {label}
                <span>{open ? "▲" : "▼"}</span>
              </button>
              {open && (
                <div className="ml-4 space-y-1">
                  {children.map((child) => (
                    <NavLink
                      key={child.route}
                      to={child.route!}
                      className={({ isActive }) =>
                        `block rounded-lg px-3 py-2 text-sm 
                        text-slate-600 dark:text-slate-400 
                        hover:bg-slate-50 dark:hover:bg-slate-800 
                        ${isActive ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300" : ""}`
                      }
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <NavLink
              key={route}
              to={route!}
              className={({ isActive }) =>
                `w-full text-left flex items-center justify-between rounded-lg px-3 py-2 
                 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 
                 ${isActive ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300" : ""}`
              }
            >
              {label}
            </NavLink>
          )
        )}
      </div>
    </aside>
  );
}