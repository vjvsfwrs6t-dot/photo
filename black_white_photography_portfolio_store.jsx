import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Leica / Magnum / Steidl-inspired minimal data
const photos = [
  { id: 1, title: "Untitled, Zagreb", year: "2023", price: "€120" },
  { id: 2, title: "Untitled, Berlin", year: "2022", price: "€120" },
  { id: 3, title: "Untitled, Paris", year: "2024", price: "€150" },
];

const books = [
  { id: 1, title: "Shadows of the Street", year: "2021", price: "€45" },
  { id: 2, title: "Quiet Cities", year: "2024", price: "€55" },
];

export default function PortfolioStore() {
  return (
    <div className="min-h-screen bg-white text-black font-extralight tracking-tight">
      {/* Fixed Minimal Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-20 py-4 flex justify-between items-center bg-white/80 backdrop-blur">
        <span className="text-sm uppercase">Photographer Name</span>
        <nav className="text-sm space-x-6">
          <a className="hover:opacity-60" href="#work">Work</a>
          <a className="hover:opacity-60" href="#prints">Prints</a>
          <a className="hover:opacity-60" href="#books">Books</a>
          <a className="hover:opacity-60" href="#about">About</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="h-screen flex flex-col justify-center px-6 md:px-20">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-6xl md:text-8xl leading-none"
        >
          Black & White
        </motion.h1>
        <p className="mt-8 max-w-md text-sm text-neutral-500">
          Street photography. Quiet moments. Printed with intention.
        </p>
      </section>

      {/* Gallery */}
      <section id="work" className="px-6 md:px-20 py-32 grid grid-cols-1 md:grid-cols-3 gap-24">
        {photos.map((photo) => (
          <motion.div
            key={photo.id}
            whileHover={{ opacity: 0.85 }}
            transition={{ duration: 0.4 }}
            className="cursor-pointer"
          >
            <div className="aspect-[3/4] bg-neutral-100 mb-6" />
            <div className="text-xs uppercase tracking-wide">
              <p>{photo.title}</p>
              <p className="text-neutral-400">{photo.year}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Prints */}
      <section id="prints" className="px-6 md:px-20 py-32 border-t">
        <h2 className="text-2xl mb-20 uppercase tracking-wide">Fine Art Prints</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
          {photos.map((photo) => (
            <Card key={photo.id} className="border-none shadow-none">
              <CardContent className="p-0">
                <div className="aspect-[3/4] bg-neutral-100 mb-6" />
                <div className="flex justify-between items-center text-sm">
                  <span>{photo.title}</span>
                  <Button variant="ghost" className="p-0 h-auto">{photo.price}</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Books */}
      <section id="books" className="px-6 md:px-20 py-32 border-t">
        <h2 className="text-2xl mb-20 uppercase tracking-wide">Books</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {books.map((book) => (
            <Card key={book.id} className="border-none shadow-none">
              <CardContent className="p-0">
                <div className="h-80 bg-neutral-100 mb-6" />
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <p>{book.title}</p>
                    <p className="text-neutral-400 text-xs">{book.year}</p>
                  </div>
                  <Button variant="ghost" className="p-0 h-auto">{book.price}</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-20 py-24 border-t text-xs text-neutral-500 flex flex-col md:flex-row justify-between">
        <span>© 2025 Photographer Name</span>
        <span>Instagram · Contact · Newsletter</span>
      </footer>
    </div>
  );
}
