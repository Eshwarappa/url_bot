// SidebarComponent.jsx
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { SidebarItem } from "./SidebarItems";
import styles from "./Sidebar.module.css";

const SidebarComponent = () => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const toggleSection = (title:any) => {
    setOpenSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <div className={`${styles.sidebar} dark:${styles.dark}`}> {/* Sidebar container */}
      {/* Header */}
      <div className={styles["sidebar-header"]}>
        <span style={{ color: "var(--sidebar-accent)" }}>🤖</span> Product Assistant
      </div>

      {/* Menu */}
      <div className={styles["sidebar-menu"]}>
        {SidebarItem.map((section, sIndex) => (
          <div key={sIndex} className={styles["sidebar-section"]}>
            {/* Section Header */}
            <button
              onClick={() => toggleSection(section.title)}
              className={styles["sidebar-section-header"]}
            >
              {section.title}
              {section.items?.length > 0 &&
                (openSections[section.title] ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                ))}
            </button>

            {/* Section Items */}
            {openSections[section.title] && (
              <div className={styles["sidebar-items"]}>
                {section.items.map((item, iIndex) => (
                  <NavLink
                    key={iIndex}
                    to={item.url}
                    className={({ isActive }) =>
                      `${styles["sidebar-item"]} ${isActive ? styles["active"] : ""}`
                    }
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className={styles["sidebar-footer"]}>
        © 2025 Company
      </div>
    </div>
  );
};

export default SidebarComponent;
