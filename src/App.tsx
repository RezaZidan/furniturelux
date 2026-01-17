import Layout from "./components/layout/Layout";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Categories from "./components/sections/Categories";
import Rooms from "./components/sections/Rooms";
import Products from "./components/sections/Products";
import Collections from "./components/sections/Collections";
import Testimonials from "./components/sections/Testimonials";
import CTA from "./components/sections/CTA";
import Footer from "./components/sections/Footer";

function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Categories />
      <Rooms />
      <Products />
      <Collections />
      <Testimonials />
      <CTA />
      <Footer />
    </Layout>
  );
}

export default App;
