import './globals.css';
export const metadata = {
 title: '11:11 Café — A little escape in Aizawl',
 description: 'Step inside a black-and-white sketchbook café in Aizawl, Mizoram. Explore the room, discover the menu and plan your visit.',
 robots: {index:false, follow:false},
};
export default function RootLayout({children}) {
 return <html lang="en"><body>{children}</body></html>;
}
