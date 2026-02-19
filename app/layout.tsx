import "./globals.css";
import { LoaderProvider } from "./context/LoaderContext";
import Loader from "./components/Loader";
import ReduxProvider from "./redux/ReduxProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          <LoaderProvider>
            <Loader />
            {children}
          </LoaderProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
