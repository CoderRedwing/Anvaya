import SkipLink from './components/layout/SkipLink.jsx';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './components/sections/Hero.jsx';
import Idea from './components/sections/Idea.jsx';
import HowItWorks from './components/sections/HowItWorks.jsx';
import Waitlist from './components/sections/Waitlist.jsx';

export default function App() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main">
        <Hero />
        <Idea />
        <HowItWorks />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
