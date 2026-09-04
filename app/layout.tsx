import type { Metadata, Viewport } from "next";
import "./globals.css";
import styles from "./page.module.css";
import { AppProvider } from "@/lib/AppContext";
import { DistrictProvider } from "@/lib/DistrictContext";
import { AdminDataProvider } from "@/lib/AdminContext";

export const metadata: Metadata = {
  title: "KDL បញ្ជាទិញ",
  description: "កម្មវិធីបញ្ជាទិញទំនិញ KDL",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="km">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AppProvider>
          <DistrictProvider>
            <AdminDataProvider>
              <div className={styles.stage}>
                <div className={styles.appScreen}>
                  {children}
                </div>
              </div>
            </AdminDataProvider>
          </DistrictProvider>
        </AppProvider>
      </body>
    </html>
  );
}
