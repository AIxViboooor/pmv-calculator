import './globals.css';

export const metadata = {
  title: 'PVM Skaičiuoklė | Technogym Lietuva',
  description: 'Lietuvos PVM skaičiuoklė Technogym sporto įrangai. Skaičiuokite PVM, procentus ir kitas sumas.',
  keywords: 'PVM, skaičiuoklė, Lietuva, Technogym, sporto įranga, mokesčiai, procentai',
  authors: [{ name: 'Technogym' }],
  openGraph: {
    title: 'PVM Skaičiuoklė | Technogym Lietuva',
    description: 'Lietuvos PVM skaičiuoklė Technogym sporto įrangai',
    locale: 'lt_LT',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="lt">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
