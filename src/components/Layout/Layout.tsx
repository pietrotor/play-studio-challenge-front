import React from "react";
import styles from "./Layout.module.scss";

interface ILayoutProps {
  children: React.ReactNode;
  className?: string;
}

export const Layout: React.FC<ILayoutProps> = ({ children, className }) => {
  return (
    <div className={`${styles.layout} ${className || ""}`}>
      <main className={styles.container}>
        {children}
      </main>
    </div>
  );
};